package edu.unad.carteradigital.repository;

import edu.unad.carteradigital.domain.Cuota;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CuotaRepository extends JpaRepository<Cuota, UUID> {
    List<Cuota> findByVentaIdOrderByNumeroCuotaAsc(UUID ventaId);
}
