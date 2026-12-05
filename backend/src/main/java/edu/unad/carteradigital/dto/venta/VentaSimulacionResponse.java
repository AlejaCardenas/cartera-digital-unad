package edu.unad.carteradigital.dto.venta;

import edu.unad.carteradigital.domain.Periodicidad;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record VentaSimulacionResponse(
        UUID clienteId,
        String descripcion,
        BigDecimal valorTotal,
        Integer numeroCuotas,
        Periodicidad periodicidad,
        LocalDate fechaInicioPagos,
        List<CuotaPlanItem> cuotas,
        BigDecimal sumaCuotas
) {}
