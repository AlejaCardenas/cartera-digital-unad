package edu.unad.carteradigital.web;

import edu.unad.carteradigital.dto.abono.AbonoRequest;
import edu.unad.carteradigital.dto.abono.AbonoResponse;
import edu.unad.carteradigital.dto.venta.*;
import edu.unad.carteradigital.security.SecurityUtils;
import edu.unad.carteradigital.service.AbonoService;
import edu.unad.carteradigital.service.VentaService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ventas")
public class VentaController {
    private final VentaService ventaService;
    private final AbonoService abonoService;

    public VentaController(VentaService ventaService, AbonoService abonoService) {
        this.ventaService = ventaService;
        this.abonoService = abonoService;
    }

    @PostMapping("/simular")
    public VentaSimulacionResponse simular(@Valid @RequestBody VentaRequest request) {
        return ventaService.simular(request, SecurityUtils.currentUser());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VentaResponse crear(@Valid @RequestBody VentaRequest request) {
        return ventaService.crear(request, SecurityUtils.currentUser());
    }

    @GetMapping
    public List<VentaResponse> listar() {
        return ventaService.listar(SecurityUtils.currentUser());
    }

    @GetMapping("/{id}")
    public VentaResponse detalle(@PathVariable UUID id) {
        return ventaService.detalle(id, SecurityUtils.currentUser());
    }

    @GetMapping("/{id}/cuotas")
    public List<CuotaResponse> cuotas(@PathVariable UUID id) {
        return ventaService.cuotas(id, SecurityUtils.currentUser());
    }

    @PostMapping("/{id}/abonos")
    @ResponseStatus(HttpStatus.CREATED)
    public AbonoResponse registrarAbono(@PathVariable UUID id, @Valid @RequestBody AbonoRequest request) {
        return abonoService.registrar(id, request, SecurityUtils.currentUser());
    }

    @GetMapping("/{id}/abonos")
    public List<AbonoResponse> listarAbonos(@PathVariable UUID id) {
        return abonoService.listarPorVenta(id, SecurityUtils.currentUser());
    }
}
