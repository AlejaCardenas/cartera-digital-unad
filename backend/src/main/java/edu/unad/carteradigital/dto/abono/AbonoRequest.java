package edu.unad.carteradigital.dto.abono;

import edu.unad.carteradigital.domain.MedioPago;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record AbonoRequest(
        @NotNull @DecimalMin(value = "0.01") @Digits(integer = 12, fraction = 2) BigDecimal valor,
        @NotNull MedioPago medioPago,
        @NotNull LocalDate fecha,
        @Size(max = 120) String referencia,
        @Size(max = 500) String observacion
) {}
