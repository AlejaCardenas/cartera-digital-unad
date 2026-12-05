package edu.unad.carteradigital.dto.auth;

import edu.unad.carteradigital.domain.Rol;
import java.util.UUID;

public record UserResponse(UUID id, String nombre, String email, Rol rol) {}
