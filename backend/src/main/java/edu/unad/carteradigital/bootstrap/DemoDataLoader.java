package edu.unad.carteradigital.bootstrap;

import edu.unad.carteradigital.domain.*;
import edu.unad.carteradigital.repository.ClienteRepository;
import edu.unad.carteradigital.repository.UsuarioRepository;
import edu.unad.carteradigital.repository.VentaRepository;
import edu.unad.carteradigital.service.CuotaCalculator;
import edu.unad.carteradigital.dto.venta.CuotaPlanItem;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DemoDataLoader implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(DemoDataLoader.class);

    private final boolean enabled;
    private final String adminPassword;
    private final String vendorAPassword;
    private final String vendorBPassword;
    private final UsuarioRepository usuarioRepository;
    private final ClienteRepository clienteRepository;
    private final VentaRepository ventaRepository;
    private final PasswordEncoder passwordEncoder;
    private final CuotaCalculator cuotaCalculator;

    public DemoDataLoader(
            @Value("${app.seed.enabled:true}") boolean enabled,
            @Value("${app.seed.admin-password:change-me-academic-admin}") String adminPassword,
            @Value("${app.seed.vendor-a-password:change-me-academic-vendor-a}") String vendorAPassword,
            @Value("${app.seed.vendor-b-password:change-me-academic-vendor-b}") String vendorBPassword,
            UsuarioRepository usuarioRepository,
            ClienteRepository clienteRepository,
            VentaRepository ventaRepository,
            PasswordEncoder passwordEncoder,
            CuotaCalculator cuotaCalculator) {
        this.enabled = enabled;
        this.adminPassword = adminPassword;
        this.vendorAPassword = vendorAPassword;
        this.vendorBPassword = vendorBPassword;
        this.usuarioRepository = usuarioRepository;
        this.clienteRepository = clienteRepository;
        this.ventaRepository = ventaRepository;
        this.passwordEncoder = passwordEncoder;
        this.cuotaCalculator = cuotaCalculator;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!enabled || usuarioRepository.count() > 0) {
            return;
        }
        log.info("Cargando datos de demostración académica UNAD...");

        Usuario admin = user("Administrador UNAD", "admin.unad@example.test", adminPassword, Rol.ADMINISTRADOR);
        Usuario va = user("Vendedor Ana", "vendedor.a@example.test", vendorAPassword, Rol.VENDEDOR);
        Usuario vb = user("Vendedor Bruno", "vendedor.b@example.test", vendorBPassword, Rol.VENDEDOR);
        usuarioRepository.saveAll(List.of(admin, va, vb));

        Cliente c1 = cliente(va, "1001001001", "Laura", "Pérez", "3001112233", "laura.perez@example.test", "Calle 10 #5-20");
        Cliente c2 = cliente(va, "1001001002", "Carlos", "Gómez", "3002223344", null, "Carrera 7 #12-34");
        Cliente c3 = cliente(vb, "2002002001", "María", "Ruiz", "3103334455", "maria.ruiz@example.test", null);
        clienteRepository.saveAll(List.of(c1, c2, c3));

        Venta venta = new Venta();
        venta.setCliente(c1);
        venta.setVendedor(va);
        venta.setDescripcion("Electrodoméstico demo");
        venta.setValorTotal(new BigDecimal("300000.00"));
        venta.setNumeroCuotas(3);
        venta.setPeriodicidad(Periodicidad.MENSUAL);
        venta.setFechaInicioPagos(LocalDate.now().plusDays(7));
        venta.setEstado(EstadoVenta.PENDIENTE);
        venta.setValorAbonado(BigDecimal.ZERO.setScale(2));
        List<CuotaPlanItem> plan = cuotaCalculator.calcular(
                venta.getValorTotal(), 3, Periodicidad.MENSUAL, venta.getFechaInicioPagos());
        for (CuotaPlanItem item : plan) {
            Cuota cuota = new Cuota();
            cuota.setNumeroCuota(item.numeroCuota());
            cuota.setFechaVencimiento(item.fechaVencimiento());
            cuota.setValor(item.valor());
            cuota.setValorPagado(BigDecimal.ZERO.setScale(2));
            cuota.setEstado(EstadoCuota.PENDIENTE);
            venta.addCuota(cuota);
        }
        ventaRepository.save(venta);
        log.info("Seed académico listo (admin + 2 vendedores + clientes/venta demo)");
    }

    private Usuario user(String nombre, String email, String rawPassword, Rol rol) {
        Usuario u = new Usuario();
        u.setNombre(nombre);
        u.setEmail(email);
        u.setPasswordHash(passwordEncoder.encode(rawPassword));
        u.setRol(rol);
        u.setEstado(EstadoUsuario.ACTIVO);
        return u;
    }

    private Cliente cliente(Usuario vendedor, String id, String nombre, String apellidos,
                            String tel, String correo, String dir) {
        Cliente c = new Cliente();
        c.setVendedor(vendedor);
        c.setIdentificacion(id);
        c.setNombre(nombre);
        c.setApellidos(apellidos);
        c.setTelefono(tel);
        c.setCorreo(correo);
        c.setDireccion(dir);
        return c;
    }
}
