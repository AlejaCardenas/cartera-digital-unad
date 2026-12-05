package edu.unad.carteradigital.dto.venta;

import edu.unad.carteradigital.domain.EstadoVenta;
import edu.unad.carteradigital.domain.Periodicidad;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record VentaResponse(
        UUID id,
        UUID clienteId,
        String clienteNombre,
        String clienteIdentificacion,
        String descripcion,
        BigDecimal valorTotal,
        BigDecimal valorAbonado,
        BigDecimal saldoPendiente,
        Integer numeroCuotas,
        Periodicidad periodicidad,
        LocalDate fechaInicioPagos,
        EstadoVenta estado,
        Instant registradoEn,
        List<CuotaResponse> cuotas
) {}
