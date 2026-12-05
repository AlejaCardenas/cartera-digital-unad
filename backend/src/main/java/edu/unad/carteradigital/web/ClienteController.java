package edu.unad.carteradigital.web;

import edu.unad.carteradigital.dto.cliente.ClienteRequest;
import edu.unad.carteradigital.dto.cliente.ClienteResponse;
import edu.unad.carteradigital.security.SecurityUtils;
import edu.unad.carteradigital.service.ClienteService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {
    private final ClienteService clienteService;

    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ClienteResponse crear(@Valid @RequestBody ClienteRequest request) {
        return clienteService.crear(request, SecurityUtils.currentUser());
    }

    @GetMapping
    public List<ClienteResponse> listar(@RequestParam(required = false) String q) {
        return clienteService.listar(q, SecurityUtils.currentUser());
    }

    @GetMapping("/{id}")
    public ClienteResponse detalle(@PathVariable UUID id) {
        return clienteService.detalle(id, SecurityUtils.currentUser());
    }
}
