package edu.unad.carteradigital.dto.venta;

import java.math.BigDecimal;
import java.time.LocalDate;

public record CuotaPlanItem(int numeroCuota, LocalDate fechaVencimiento, BigDecimal valor) {}
