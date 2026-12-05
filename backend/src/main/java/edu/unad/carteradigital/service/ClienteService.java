package edu.unad.carteradigital.service;

import edu.unad.carteradigital.domain.Cliente;
import edu.unad.carteradigital.domain.Usuario;
import edu.unad.carteradigital.dto.cliente.ClienteRequest;
import edu.unad.carteradigital.dto.cliente.ClienteResponse;
import edu.unad.carteradigital.exception.ApiException;
import edu.unad.carteradigital.repository.ClienteRepository;
import edu.unad.carteradigital.repository.UsuarioRepository;
import edu.unad.carteradigital.security.UsuarioPrincipal;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ClienteService {
    private final ClienteRepository clienteRepository;
    private final UsuarioRepository usuarioRepository;

    public ClienteService(ClienteRepository clienteRepository, UsuarioRepository usuarioRepository) {
        this.clienteRepository = clienteRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional
    public ClienteResponse crear(ClienteRequest request, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        if (clienteRepository.existsByVendedorIdAndIdentificacion(vendedor.getId(), request.identificacion().trim())) {
            throw new ApiException(HttpStatus.CONFLICT, "DUPLICATE_IDENTIFICACION",
                    "Ya existe un cliente con esa identificación para este vendedor");
        }
        Cliente c = new Cliente();
        c.setIdentificacion(request.identificacion().trim());
        c.setNombre(request.nombre().trim());
        c.setApellidos(request.apellidos().trim());
        c.setTelefono(request.telefono().trim());
        c.setCorreo(blankToNull(request.correo()));
        c.setDireccion(blankToNull(request.direccion()));
        c.setVendedor(vendedor);
        return toResponse(clienteRepository.save(c));
    }

    @Transactional(readOnly = true)
    public List<ClienteResponse> listar(String q, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        return clienteRepository.searchByVendedor(vendedor.getId(), q == null ? "" : q.trim())
                .stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ClienteResponse detalle(UUID id, UsuarioPrincipal principal) {
        Usuario vendedor = requireVendedor(principal);
        Cliente c = clienteRepository.findByIdAndVendedorId(id, vendedor.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "CLIENTE_NOT_FOUND", "Cliente no encontrado"));
        return toResponse(c);
    }

    private Usuario requireVendedor(UsuarioPrincipal principal) {
        if (principal.getRol().name().equals("ADMINISTRADOR")) {
            // Admin no opera clientes de vendedor en este prototipo
            throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", "Operación exclusiva de vendedor");
        }
        return usuarioRepository.findById(principal.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "No autenticado"));
    }

    private ClienteResponse toResponse(Cliente c) {
        return new ClienteResponse(c.getId(), c.getIdentificacion(), c.getNombre(), c.getApellidos(),
                c.getNombreCompleto(), c.getTelefono(), c.getCorreo(), c.getDireccion(), c.getRegistradoEn());
    }

    private String blankToNull(String value) {
        if (value == null || value.isBlank()) return null;
        return value.trim();
    }
}
