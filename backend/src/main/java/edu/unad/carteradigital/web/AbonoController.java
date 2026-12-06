package edu.unad.carteradigital.web;

import edu.unad.carteradigital.dto.abono.AbonoResponse;
import edu.unad.carteradigital.security.SecurityUtils;
import edu.unad.carteradigital.service.AbonoService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Historial de abonos del vendedor autenticado (SCRUM-8). */
@RestController
@RequestMapping("/api/abonos")
public class AbonoController {
    private final AbonoService abonoService;

    public AbonoController(AbonoService abonoService) {
        this.abonoService = abonoService;
    }

    @GetMapping
    public List<AbonoResponse> historial(@RequestParam(required = false) String estado) {
        return abonoService.listarPorVendedor(SecurityUtils.currentUser(), estado);
    }
}
