package edu.unad.carteradigital.repository;

import edu.unad.carteradigital.domain.Venta;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface VentaRepository extends JpaRepository<Venta, UUID> {
    @EntityGraph(attributePaths = {"cliente"})
    List<Venta> findByVendedorIdOrderByRegistradoEnDesc(UUID vendedorId);

    @EntityGraph(attributePaths = {"cliente", "vendedor", "cuotas"})
    @Query("select v from Venta v where v.id = :id and v.vendedor.id = :vendedorId")
    Optional<Venta> findByIdAndVendedorId(@Param("id") UUID id, @Param("vendedorId") UUID vendedorId);
}
