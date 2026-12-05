package edu.unad.carteradigital.dto.cliente;

import java.time.Instant;
import java.util.UUID;

public record ClienteResponse(
        UUID id,
        String identificacion,
        String nombre,
        String apellidos,
        String nombreCompleto,
        String telefono,
        String correo,
        String direccion,
        Instant registradoEn
) {}
