package edu.unad.carteradigital.service;

import edu.unad.carteradigital.domain.Periodicidad;
import edu.unad.carteradigital.dto.venta.CuotaPlanItem;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class CuotaCalculator {

    public List<CuotaPlanItem> calcular(BigDecimal valorTotal, int numeroCuotas,
                                        Periodicidad periodicidad, LocalDate fechaInicio) {
        if (valorTotal == null || valorTotal.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("El valor debe ser mayor que cero");
        }
        if (numeroCuotas < 1) {
            throw new IllegalArgumentException("El número de cuotas debe ser positivo");
        }
        BigDecimal base = valorTotal.divide(BigDecimal.valueOf(numeroCuotas), 2, RoundingMode.DOWN);
        BigDecimal acumulado = BigDecimal.ZERO;
        List<CuotaPlanItem> plan = new ArrayList<>();
        LocalDate fecha = fechaInicio;
        for (int i = 1; i <= numeroCuotas; i++) {
            BigDecimal valor;
            if (i == numeroCuotas) {
                valor = valorTotal.subtract(acumulado).setScale(2, RoundingMode.HALF_UP);
            } else {
                valor = base;
                acumulado = acumulado.add(valor);
            }
            plan.add(new CuotaPlanItem(i, fecha, valor));
            fecha = nextDate(fecha, periodicidad);
        }
        return plan;
    }

    public BigDecimal suma(List<CuotaPlanItem> plan) {
        return plan.stream().map(CuotaPlanItem::valor).reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private LocalDate nextDate(LocalDate current, Periodicidad periodicidad) {
        return switch (periodicidad) {
            case QUINCENAL -> current.plusDays(15);
            case MENSUAL -> current.plusMonths(1);
        };
    }
}
