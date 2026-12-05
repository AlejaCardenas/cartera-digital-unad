package edu.unad.carteradigital.service;

import edu.unad.carteradigital.domain.*;
import edu.unad.carteradigital.dto.venta.*;
import edu.unad.carteradigital.exception.ApiException;
import edu.unad.carteradigital.repository.ClienteRepository;
import edu.unad.carteradigital.repository.UsuarioRepository;
import edu.unad.carteradigital.repository.VentaRepository;
import edu.unad.carteradigital.security.UsuarioPrincipal;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VentaService {
    private final VentaRepository ventaRepository;
    private final ClienteRepository clienteRepository;
    private final UsuarioRepository usuarioRepository;
    private final CuotaCalculator cuotaCalculator;

    public VentaService(VentaRepository ventaRepository, ClienteRepository clienteRepository,
                        UsuarioRepository usuarioRepository, CuotaCalculator cuotaCalculator) {
        this.ventaRepository = ventaRepository;
        this.clienteRepository = clienteRepository;
        this.usuarioRepository = usuarioRepository;
        this.cuotaCalculator = cuotaCalculator;
    }

    @Transactional(readOnly = true)
    public VentaSimulacionResponse simular(VentaRequest request, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        requireClientePropio(request.clienteId(), vendedor.getId());
        validateVentaInput(request);
        List<CuotaPlanItem> plan = cuotaCalculator.calcular(
                request.valorTotal(), request.numeroCuotas(), request.periodicidad(), request.fechaInicioPagos());
        return new VentaSimulacionResponse(
                request.clienteId(), request.descripcion(), request.valorTotal(), request.numeroCuotas(),
                request.periodicidad(), request.fechaInicioPagos(), plan, cuotaCalculator.suma(plan));
    }

    @Transactional
    public VentaResponse crear(VentaRequest request, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        Cliente cliente = requireClientePropio(request.clienteId(), vendedor.getId());
        validateVentaInput(request);
        List<CuotaPlanItem> plan = cuotaCalculator.calcular(
                request.valorTotal(), request.numeroCuotas(), request.periodicidad(), request.fechaInicioPagos());
        BigDecimal suma = cuotaCalculator.suma(plan);
        if (suma.compareTo(request.valorTotal()) != 0) {
            throw new ApiException(HttpStatus.UNPROCESSABLE_ENTITY, "CUOTA_SUM_MISMATCH",
                    "La suma de cuotas no coincide con el valor total");
        }

        Venta venta = new Venta();
        venta.setCliente(cliente);
        venta.setVendedor(vendedor);
        venta.setDescripcion(request.descripcion().trim());
        venta.setValorTotal(request.valorTotal().setScale(2));
        venta.setNumeroCuotas(request.numeroCuotas());
        venta.setPeriodicidad(request.periodicidad());
        venta.setFechaInicioPagos(request.fechaInicioPagos());
        venta.setEstado(EstadoVenta.PENDIENTE);
        venta.setValorAbonado(BigDecimal.ZERO.setScale(2));

        for (CuotaPlanItem item : plan) {
            Cuota cuota = new Cuota();
            cuota.setNumeroCuota(item.numeroCuota());
            cuota.setFechaVencimiento(item.fechaVencimiento());
            cuota.setValor(item.valor());
            cuota.setValorPagado(BigDecimal.ZERO.setScale(2));
            cuota.setEstado(resolveEstadoCuota(item.fechaVencimiento(), BigDecimal.ZERO, item.valor()));
            venta.addCuota(cuota);
        }

        return toResponse(ventaRepository.save(venta), true);
    }

    @Transactional(readOnly = true)
    public List<VentaResponse> listar(UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        return ventaRepository.findByVendedorIdOrderByRegistradoEnDesc(vendedor.getId())
                .stream().map(v -> toResponse(v, false)).toList();
    }

    @Transactional(readOnly = true)
    public VentaResponse detalle(UUID id, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        Venta venta = ventaRepository.findByIdAndVendedorId(id, vendedor.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "VENTA_NOT_FOUND", "Venta no encontrada"));
        return toResponse(venta, true);
    }

    @Transactional(readOnly = true)
    public List<CuotaResponse> cuotas(UUID ventaId, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        Venta venta = ventaRepository.findByIdAndVendedorId(ventaId, vendedor.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "VENTA_NOT_FOUND", "Venta no encontrada"));
        return venta.getCuotas().stream().map(this::toCuota).toList();
    }

    private void validateVentaInput(VentaRequest request) {
        if (request.valorTotal().compareTo(new BigDecimal("10000000.00")) > 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "VALOR_INVALIDO", "Valor de venta fuera de rango académico");
        }
        if (request.fechaInicioPagos().isBefore(LocalDate.now().minusYears(1))) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "FECHA_INVALIDA", "Fecha de inicio de pagos inválida");
        }
    }

    private Cliente requireClientePropio(UUID clienteId, UUID vendedorId) {
        return clienteRepository.findByIdAndVendedorId(clienteId, vendedorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "CLIENTE_NOT_FOUND",
                        "Cliente no encontrado o no pertenece al vendedor"));
    }

    private Usuario requireVendedor(UsuarioPrincipal principal) {
        if (!principal.getRol().equals(Rol.VENDEDOR)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", "Operación exclusiva de vendedor");
        }
        return usuarioRepository.findById(principal.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "No autenticado"));
    }

    private EstadoCuota resolveEstadoCuota(LocalDate vencimiento, BigDecimal pagado, BigDecimal valor) {
        if (pagado.compareTo(valor) >= 0) return EstadoCuota.PAGADA;
        if (pagado.compareTo(BigDecimal.ZERO) > 0) {
            return vencimiento.isBefore(LocalDate.now()) ? EstadoCuota.VENCIDA : EstadoCuota.PARCIAL;
        }
        return vencimiento.isBefore(LocalDate.now()) ? EstadoCuota.VENCIDA : EstadoCuota.PENDIENTE;
    }

    private VentaResponse toResponse(Venta v, boolean includeCuotas) {
        List<CuotaResponse> cuotas = includeCuotas
                ? v.getCuotas().stream().map(this::toCuota).toList()
                : List.of();
        return new VentaResponse(
                v.getId(),
                v.getCliente().getId(),
                v.getCliente().getNombreCompleto(),
                v.getCliente().getIdentificacion(),
                v.getDescripcion(),
                v.getValorTotal(),
                v.getValorAbonado(),
                v.getSaldoPendiente(),
                v.getNumeroCuotas(),
                v.getPeriodicidad(),
                v.getFechaInicioPagos(),
                v.getEstado(),
                v.getRegistradoEn(),
                cuotas
        );
    }

    private CuotaResponse toCuota(Cuota c) {
        EstadoCuota estado = resolveEstadoCuota(c.getFechaVencimiento(), c.getValorPagado(), c.getValor());
        return new CuotaResponse(c.getId(), c.getNumeroCuota(), c.getFechaVencimiento(),
                c.getValor(), c.getValorPagado(), c.getSaldoPendiente(), estado);
    }
}
