package edu.unad.carteradigital.service;

import edu.unad.carteradigital.domain.*;
import edu.unad.carteradigital.dto.abono.AbonoRequest;
import edu.unad.carteradigital.dto.abono.AbonoResponse;
import edu.unad.carteradigital.exception.ApiException;
import edu.unad.carteradigital.repository.AbonoRepository;
import edu.unad.carteradigital.repository.UsuarioRepository;
import edu.unad.carteradigital.repository.VentaRepository;
import edu.unad.carteradigital.security.UsuarioPrincipal;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AbonoService {
    private final AbonoRepository abonoRepository;
    private final VentaRepository ventaRepository;
    private final UsuarioRepository usuarioRepository;

    public AbonoService(AbonoRepository abonoRepository, VentaRepository ventaRepository,
                        UsuarioRepository usuarioRepository) {
        this.abonoRepository = abonoRepository;
        this.ventaRepository = ventaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional
    public AbonoResponse registrar(UUID ventaId, AbonoRequest request, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        Venta venta = ventaRepository.findByIdAndVendedorId(ventaId, vendedor.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "VENTA_NOT_FOUND", "Venta no encontrada"));

        if (venta.getEstado() == EstadoVenta.PAGADA || venta.getSaldoPendiente().compareTo(BigDecimal.ZERO) <= 0) {
            throw new ApiException(HttpStatus.CONFLICT, "VENTA_PAGADA", "La venta ya está completamente pagada");
        }

        BigDecimal valor = request.valor().setScale(2);
        if (valor.compareTo(BigDecimal.ZERO) <= 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "MONTO_INVALIDO", "El monto debe ser mayor que cero");
        }

        BigDecimal pendientes = abonoRepository.sumPendientesByVenta(venta.getId());
        BigDecimal disponible = venta.getSaldoPendiente().subtract(pendientes);
        if (valor.compareTo(disponible) > 0) {
            throw new ApiException(HttpStatus.UNPROCESSABLE_ENTITY, "MONTO_EXCEDE_SALDO",
                    "El monto supera el saldo disponible (considerando abonos pendientes)");
        }

        Abono abono = new Abono();
        abono.setVenta(venta);
        abono.setVendedor(vendedor);
        abono.setValor(valor);
        abono.setFecha(request.fecha() != null ? request.fecha() : LocalDate.now());
        abono.setMedioPago(request.medioPago());
        abono.setReferencia(blankToNull(request.referencia()));
        abono.setObservacion(blankToNull(request.observacion()));

        if (request.medioPago() == MedioPago.EFECTIVO) {
            abono.setEstado(EstadoAbono.APROBADO);
            abono.setAprobadoPor(vendedor);
            abono.setDecididoEn(Instant.now());
            aplicarAbono(venta, abono);
        } else {
            abono.setEstado(EstadoAbono.PENDIENTE);
        }

        return toResponse(abonoRepository.save(abono));
    }

    @Transactional(readOnly = true)
    public List<AbonoResponse> listarPorVenta(UUID ventaId, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        ventaRepository.findByIdAndVendedorId(ventaId, vendedor.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "VENTA_NOT_FOUND", "Venta no encontrada"));
        return abonoRepository.findByVentaIdOrderByRegistradoEnDesc(ventaId).stream().map(this::toResponse).toList();
    }

    /** SCRUM-8 — historial de abonos del vendedor (cliente, fecha, valor, estado). */
    @Transactional(readOnly = true)
    public List<AbonoResponse> listarPorVendedor(UsuarioPrincipal principal, String estado) {
        Usuario vendedor = requireVendedor(principal);
        List<Abono> abonos;
        if (estado != null && !estado.isBlank()) {
            EstadoAbono e = EstadoAbono.valueOf(estado.trim().toUpperCase());
            abonos = abonoRepository.findByVendedorIdAndEstadoOrderByRegistradoEnDesc(vendedor.getId(), e);
        } else {
            abonos = abonoRepository.findByVendedorIdOrderByRegistradoEnDesc(vendedor.getId());
        }
        return abonos.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<AbonoResponse> listarAdmin(String estado) {
        List<Abono> abonos;
        if (estado != null && !estado.isBlank()) {
            EstadoAbono e = EstadoAbono.valueOf(estado.trim().toUpperCase());
            abonos = abonoRepository.findByEstadoOrderByRegistradoEnDesc(e);
        } else {
            abonos = abonoRepository.findAllByOrderByRegistradoEnDesc();
        }
        return abonos.stream().map(this::toResponse).toList();
    }

    @Transactional
    public AbonoResponse aprobar(UUID abonoId, UsuarioPrincipal principal) {
        Usuario admin = requireAdmin(principal);
        Abono abono = loadAbonoForDecision(abonoId);
        if (abono.getEstado() != EstadoAbono.PENDIENTE) {
            throw new ApiException(HttpStatus.CONFLICT, "ABONO_NO_PENDIENTE", "El abono no está pendiente");
        }
        Venta venta = abono.getVenta();
        // ensure cuotas initialized
        venta.getCuotas().size();
        BigDecimal disponible = venta.getSaldoPendiente();
        if (abono.getValor().compareTo(disponible) > 0) {
            throw new ApiException(HttpStatus.UNPROCESSABLE_ENTITY, "MONTO_EXCEDE_SALDO",
                    "El abono supera el saldo pendiente actual");
        }
        abono.setEstado(EstadoAbono.APROBADO);
        abono.setAprobadoPor(admin);
        abono.setDecididoEn(Instant.now());
        aplicarAbono(venta, abono);
        return toResponse(abonoRepository.save(abono));
    }

    @Transactional
    public AbonoResponse rechazar(UUID abonoId, UsuarioPrincipal principal) {
        Usuario admin = requireAdmin(principal);
        Abono abono = loadAbonoForDecision(abonoId);
        if (abono.getEstado() != EstadoAbono.PENDIENTE) {
            throw new ApiException(HttpStatus.CONFLICT, "ABONO_NO_PENDIENTE", "El abono no está pendiente");
        }
        abono.setEstado(EstadoAbono.RECHAZADO);
        abono.setAprobadoPor(admin);
        abono.setDecididoEn(Instant.now());
        return toResponse(abonoRepository.save(abono));
    }

    private Abono loadAbonoForDecision(UUID abonoId) {
        Abono abono = abonoRepository.findById(abonoId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ABONO_NOT_FOUND", "Abono no encontrado"));
        // touch associations inside transaction
        abono.getVenta().getCliente().getNombreCompleto();
        abono.getVendedor().getNombre();
        abono.getVenta().getCuotas().size();
        abono.getAplicaciones().size();
        return abono;
    }

    private void aplicarAbono(Venta venta, Abono abono) {
        if (!abono.getAplicaciones().isEmpty()) {
            throw new ApiException(HttpStatus.CONFLICT, "DOBLE_APLICACION", "El abono ya fue aplicado");
        }
        BigDecimal restante = abono.getValor();
        List<Cuota> cuotas = venta.getCuotas().stream()
                .sorted(Comparator.comparing(Cuota::getNumeroCuota))
                .toList();
        for (Cuota cuota : cuotas) {
            if (restante.compareTo(BigDecimal.ZERO) <= 0) break;
            BigDecimal saldoCuota = cuota.getSaldoPendiente();
            if (saldoCuota.compareTo(BigDecimal.ZERO) <= 0) continue;
            BigDecimal aplicar = restante.min(saldoCuota);
            cuota.setValorPagado(cuota.getValorPagado().add(aplicar));
            if (cuota.getValorPagado().compareTo(cuota.getValor()) >= 0) {
                cuota.setEstado(EstadoCuota.PAGADA);
            } else if (cuota.getValorPagado().compareTo(BigDecimal.ZERO) > 0) {
                cuota.setEstado(cuota.getFechaVencimiento().isBefore(LocalDate.now())
                        ? EstadoCuota.VENCIDA : EstadoCuota.PARCIAL);
            }
            AplicacionAbono aplicacion = new AplicacionAbono();
            aplicacion.setCuota(cuota);
            aplicacion.setValor(aplicar);
            abono.addAplicacion(aplicacion);
            restante = restante.subtract(aplicar);
        }
        if (restante.compareTo(BigDecimal.ZERO) > 0) {
            throw new ApiException(HttpStatus.UNPROCESSABLE_ENTITY, "APLICACION_INCOMPLETA",
                    "No fue posible distribuir el abono completo entre las cuotas");
        }
        venta.setValorAbonado(venta.getValorAbonado().add(abono.getValor()));
        if (venta.getValorAbonado().compareTo(venta.getValorTotal()) >= 0) {
            venta.setEstado(EstadoVenta.PAGADA);
            venta.setValorAbonado(venta.getValorTotal());
        } else if (venta.getValorAbonado().compareTo(BigDecimal.ZERO) > 0) {
            venta.setEstado(EstadoVenta.PARCIAL);
        }
    }

    private Usuario requireVendedor(UsuarioPrincipal principal) {
        if (!principal.getRol().equals(Rol.VENDEDOR)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", "Operación exclusiva de vendedor");
        }
        return usuarioRepository.findById(principal.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "No autenticado"));
    }

    private Usuario requireAdmin(UsuarioPrincipal principal) {
        if (!principal.getRol().equals(Rol.ADMINISTRADOR)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", "Operación exclusiva de administrador");
        }
        return usuarioRepository.findById(principal.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "No autenticado"));
    }

    private AbonoResponse toResponse(Abono a) {
        Venta v = a.getVenta();
        Cliente c = v.getCliente();
        return new AbonoResponse(
                a.getId(), v.getId(), v.getDescripcion(), c.getId(), c.getNombreCompleto(),
                a.getVendedor().getId(), a.getVendedor().getNombre(),
                a.getValor(), a.getFecha(), a.getMedioPago(), a.getEstado(),
                a.getReferencia(), a.getObservacion(), a.getRegistradoEn()
        );
    }

    private String blankToNull(String value) {
        if (value == null || value.isBlank()) return null;
        return value.trim();
    }
}
