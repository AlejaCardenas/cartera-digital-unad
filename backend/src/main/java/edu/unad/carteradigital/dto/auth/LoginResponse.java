package edu.unad.carteradigital.dto.auth;

public record LoginResponse(String token, UserResponse user) {}
