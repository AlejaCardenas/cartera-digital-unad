package edu.unad.carteradigital.dto.venta;

import edu.unad.carteradigital.domain.EstadoCuota;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record CuotaResponse(
        UUID id,
        Integer numeroCuota,
        LocalDate fechaVencimiento,
        BigDecimal valor,
        BigDecimal valorPagado,
        BigDecimal saldoPendiente,
        EstadoCuota estado
) {}
