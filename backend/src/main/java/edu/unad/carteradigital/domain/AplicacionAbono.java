package edu.unad.carteradigital.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "aplicaciones_abono")
public class AplicacionAbono {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "abono_id", nullable = false)
    private Abono abono;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "cuota_id", nullable = false)
    private Cuota cuota;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal valor;

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public Abono getAbono() { return abono; }
    public void setAbono(Abono abono) { this.abono = abono; }
    public Cuota getCuota() { return cuota; }
    public void setCuota(Cuota cuota) { this.cuota = cuota; }
    public BigDecimal getValor() { return valor; }
    public void setValor(BigDecimal valor) { this.valor = valor; }
}
