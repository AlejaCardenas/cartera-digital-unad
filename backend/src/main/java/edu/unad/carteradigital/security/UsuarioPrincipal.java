package edu.unad.carteradigital.security;

import edu.unad.carteradigital.domain.Rol;
import edu.unad.carteradigital.domain.Usuario;
import java.util.Collection;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

public class UsuarioPrincipal implements UserDetails {
    private final UUID id;
    private final String email;
    private final String passwordHash;
    private final String nombre;
    private final Rol rol;
    private final boolean active;

    public UsuarioPrincipal(Usuario usuario) {
        this.id = usuario.getId();
        this.email = usuario.getEmail();
        this.passwordHash = usuario.getPasswordHash();
        this.nombre = usuario.getNombre();
        this.rol = usuario.getRol();
        this.active = usuario.getEstado().name().equals("ACTIVO");
    }

    public UUID getId() { return id; }
    public String getNombre() { return nombre; }
    public Rol getRol() { return rol; }

    @Override public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + rol.name()));
    }
    @Override public String getPassword() { return passwordHash; }
    @Override public String getUsername() { return email; }
    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return active; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled() { return active; }
}
