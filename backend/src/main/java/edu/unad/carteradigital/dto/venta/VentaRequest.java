package edu.unad.carteradigital.dto.venta;

import edu.unad.carteradigital.domain.Periodicidad;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record VentaRequest(
        @NotNull UUID clienteId,
        @NotBlank @Size(max = 250) String descripcion,
        @NotNull @DecimalMin(value = "0.01") @Digits(integer = 12, fraction = 2) BigDecimal valorTotal,
        @NotNull @Min(1) @Max(60) Integer numeroCuotas,
        @NotNull Periodicidad periodicidad,
        @NotNull LocalDate fechaInicioPagos
) {}
