package edu.unad.carteradigital.web;

import edu.unad.carteradigital.dto.abono.AbonoResponse;
import edu.unad.carteradigital.security.SecurityUtils;
import edu.unad.carteradigital.service.AbonoService;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/abonos")
public class AdminAbonoController {
    private final AbonoService abonoService;

    public AdminAbonoController(AbonoService abonoService) {
        this.abonoService = abonoService;
    }

    @GetMapping
    public List<AbonoResponse> listar(@RequestParam(required = false) String estado) {
        return abonoService.listarAdmin(estado);
    }

    @PatchMapping("/{id}/aprobar")
    public AbonoResponse aprobar(@PathVariable UUID id) {
        return abonoService.aprobar(id, SecurityUtils.currentUser());
    }

    @PatchMapping("/{id}/rechazar")
    public AbonoResponse rechazar(@PathVariable UUID id) {
        return abonoService.rechazar(id, SecurityUtils.currentUser());
    }
}
