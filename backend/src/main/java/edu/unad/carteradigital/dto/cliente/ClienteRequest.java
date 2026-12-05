package edu.unad.carteradigital.dto.cliente;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ClienteRequest(
        @NotBlank @Size(max = 40) String identificacion,
        @NotBlank @Size(max = 80) String nombre,
        @NotBlank @Size(max = 80) String apellidos,
        @NotBlank @Size(max = 30) String telefono,
        @Size(max = 180) String correo,
        @Size(max = 250) String direccion
) {}
