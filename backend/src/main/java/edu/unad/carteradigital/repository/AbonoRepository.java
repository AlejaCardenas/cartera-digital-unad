package edu.unad.carteradigital.repository;

import edu.unad.carteradigital.domain.Abono;
import edu.unad.carteradigital.domain.EstadoAbono;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AbonoRepository extends JpaRepository<Abono, UUID> {

    List<Abono> findByVentaIdOrderByRegistradoEnDesc(UUID ventaId);

    List<Abono> findByVendedorIdOrderByRegistradoEnDesc(UUID vendedorId);

    List<Abono> findByVendedorIdAndEstadoOrderByRegistradoEnDesc(UUID vendedorId, EstadoAbono estado);

    List<Abono> findAllByOrderByRegistradoEnDesc();

    List<Abono> findByEstadoOrderByRegistradoEnDesc(EstadoAbono estado);

    Optional<Abono> findById(UUID id);

    @Query("""
        select coalesce(sum(a.valor), 0) from Abono a
        where a.venta.id = :ventaId and a.estado = edu.unad.carteradigital.domain.EstadoAbono.PENDIENTE
        """)
    BigDecimal sumPendientesByVenta(@Param("ventaId") UUID ventaId);
}
