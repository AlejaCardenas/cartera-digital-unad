package edu.unad.carteradigital.service;

import edu.unad.carteradigital.domain.Usuario;
import edu.unad.carteradigital.dto.auth.LoginRequest;
import edu.unad.carteradigital.dto.auth.LoginResponse;
import edu.unad.carteradigital.dto.auth.UserResponse;
import edu.unad.carteradigital.exception.ApiException;
import edu.unad.carteradigital.repository.UsuarioRepository;
import edu.unad.carteradigital.security.JwtService;
import edu.unad.carteradigital.security.UsuarioPrincipal;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UsuarioRepository usuarioRepository;

    public AuthService(AuthenticationManager authenticationManager, JwtService jwtService,
                       UsuarioRepository usuarioRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.usuarioRepository = usuarioRepository;
    }

    public LoginResponse login(LoginRequest request) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        UsuarioPrincipal principal = (UsuarioPrincipal) auth.getPrincipal();
        Usuario usuario = usuarioRepository.findById(principal.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS", "Credenciales incorrectas"));
        String token = jwtService.generateToken(usuario);
        return new LoginResponse(token, toUser(usuario));
    }

    public UserResponse me(UsuarioPrincipal principal) {
        Usuario usuario = usuarioRepository.findById(principal.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "No autenticado"));
        return toUser(usuario);
    }

    private UserResponse toUser(Usuario u) {
        return new UserResponse(u.getId(), u.getNombre(), u.getEmail(), u.getRol());
    }
}
