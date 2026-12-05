package edu.unad.carteradigital.repository;

import edu.unad.carteradigital.domain.Cliente;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ClienteRepository extends JpaRepository<Cliente, UUID> {
    boolean existsByVendedorIdAndIdentificacion(UUID vendedorId, String identificacion);

    @Query("""
        select c from Cliente c
        where c.vendedor.id = :vendedorId
          and (
            :q is null or :q = '' or
            lower(c.nombre) like lower(concat('%', :q, '%')) or
            lower(c.apellidos) like lower(concat('%', :q, '%')) or
            lower(c.identificacion) like lower(concat('%', :q, '%'))
          )
        order by c.apellidos asc, c.nombre asc
        """)
    List<Cliente> searchByVendedor(@Param("vendedorId") UUID vendedorId, @Param("q") String q);

    Optional<Cliente> findByIdAndVendedorId(UUID id, UUID vendedorId);
}
