package edu.unad.carteradigital.web;

import edu.unad.carteradigital.dto.auth.LoginRequest;
import edu.unad.carteradigital.dto.auth.LoginResponse;
import edu.unad.carteradigital.dto.auth.UserResponse;
import edu.unad.carteradigital.security.SecurityUtils;
import edu.unad.carteradigital.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public UserResponse me() {
        return authService.me(SecurityUtils.currentUser());
    }
}
