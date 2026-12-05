package edu.unad.carteradigital.dto.abono;

import edu.unad.carteradigital.domain.EstadoAbono;
import edu.unad.carteradigital.domain.MedioPago;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record AbonoResponse(
        UUID id,
        UUID ventaId,
        String ventaDescripcion,
        UUID clienteId,
        String clienteNombre,
        UUID vendedorId,
        String vendedorNombre,
        BigDecimal valor,
        LocalDate fecha,
        MedioPago medioPago,
        EstadoAbono estado,
        String referencia,
        String observacion,
        Instant registradoEn
) {}
