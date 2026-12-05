package edu.unad.carteradigital.service;

import edu.unad.carteradigital.domain.Periodicidad;
import edu.unad.carteradigital.dto.venta.CuotaPlanItem;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class CuotaCalculatorTest {
    private final CuotaCalculator calculator = new CuotaCalculator();

    @Test
    void sumaExactaConRedondeoEnUltimaCuota() {
        List<CuotaPlanItem> plan = calculator.calcular(
                new BigDecimal("600000.00"), 6, Periodicidad.MENSUAL, LocalDate.of(2026, 1, 15));
        assertEquals(6, plan.size());
        assertEquals(new BigDecimal("600000.00"), calculator.suma(plan));
        assertEquals(new BigDecimal("100000.00"), plan.get(0).valor());
        assertEquals(LocalDate.of(2026, 1, 15), plan.get(0).fechaVencimiento());
        assertEquals(LocalDate.of(2026, 6, 15), plan.get(5).fechaVencimiento());
    }

    @Test
    void diferenciaRedondeoVaAUltima() {
        List<CuotaPlanItem> plan = calculator.calcular(
                new BigDecimal("100.00"), 3, Periodicidad.QUINCENAL, LocalDate.of(2026, 2, 1));
        assertEquals(new BigDecimal("33.33"), plan.get(0).valor());
        assertEquals(new BigDecimal("33.33"), plan.get(1).valor());
        assertEquals(new BigDecimal("33.34"), plan.get(2).valor());
        assertEquals(new BigDecimal("100.00"), calculator.suma(plan));
        assertEquals(LocalDate.of(2026, 2, 16), plan.get(1).fechaVencimiento());
    }
}
