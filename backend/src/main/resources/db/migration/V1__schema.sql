CREATE TABLE usuarios (
    id UUID PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(30) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    creado_en TIMESTAMPTZ NOT NULL
);

CREATE TABLE clientes (
    id UUID PRIMARY KEY,
    identificacion VARCHAR(40) NOT NULL,
    nombre VARCHAR(80) NOT NULL,
    apellidos VARCHAR(80) NOT NULL,
    telefono VARCHAR(30) NOT NULL,
    correo VARCHAR(180),
    direccion VARCHAR(250),
    vendedor_id UUID NOT NULL REFERENCES usuarios(id),
    registrado_en TIMESTAMPTZ NOT NULL,
    CONSTRAINT uk_cliente_vendedor_identificacion UNIQUE (vendedor_id, identificacion)
);

CREATE INDEX idx_clientes_vendedor ON clientes(vendedor_id);
CREATE INDEX idx_clientes_identificacion ON clientes(identificacion);

CREATE TABLE ventas (
    id UUID PRIMARY KEY,
    cliente_id UUID NOT NULL REFERENCES clientes(id),
    vendedor_id UUID NOT NULL REFERENCES usuarios(id),
    descripcion VARCHAR(250) NOT NULL,
    valor_total NUMERIC(14,2) NOT NULL CHECK (valor_total > 0),
    numero_cuotas INTEGER NOT NULL CHECK (numero_cuotas > 0),
    periodicidad VARCHAR(20) NOT NULL,
    fecha_inicio_pagos DATE NOT NULL,
    estado VARCHAR(20) NOT NULL,
    valor_abonado NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (valor_abonado >= 0),
    registrado_en TIMESTAMPTZ NOT NULL,
    version BIGINT NOT NULL DEFAULT 0
);

CREATE INDEX idx_ventas_vendedor ON ventas(vendedor_id);
CREATE INDEX idx_ventas_cliente ON ventas(cliente_id);

CREATE TABLE cuotas (
    id UUID PRIMARY KEY,
    venta_id UUID NOT NULL REFERENCES ventas(id) ON DELETE CASCADE,
    numero_cuota INTEGER NOT NULL,
    fecha_vencimiento DATE NOT NULL,
    valor NUMERIC(14,2) NOT NULL CHECK (valor > 0),
    valor_pagado NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (valor_pagado >= 0),
    estado VARCHAR(20) NOT NULL,
    CONSTRAINT uk_cuota_venta_numero UNIQUE (venta_id, numero_cuota)
);

CREATE INDEX idx_cuotas_venta ON cuotas(venta_id);

CREATE TABLE abonos (
    id UUID PRIMARY KEY,
    venta_id UUID NOT NULL REFERENCES ventas(id),
    vendedor_id UUID NOT NULL REFERENCES usuarios(id),
    valor NUMERIC(14,2) NOT NULL CHECK (valor > 0),
    fecha DATE NOT NULL,
    medio_pago VARCHAR(30) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    referencia VARCHAR(120),
    observacion VARCHAR(500),
    aprobado_por_id UUID REFERENCES usuarios(id),
    decidido_en TIMESTAMPTZ,
    registrado_en TIMESTAMPTZ NOT NULL,
    version BIGINT NOT NULL DEFAULT 0
);

CREATE INDEX idx_abonos_venta ON abonos(venta_id);
CREATE INDEX idx_abonos_estado ON abonos(estado);

CREATE TABLE aplicaciones_abono (
    id UUID PRIMARY KEY,
    abono_id UUID NOT NULL REFERENCES abonos(id) ON DELETE CASCADE,
    cuota_id UUID NOT NULL REFERENCES cuotas(id),
    valor NUMERIC(14,2) NOT NULL CHECK (valor > 0)
);

CREATE INDEX idx_aplicaciones_abono ON aplicaciones_abono(abono_id);
CREATE INDEX idx_aplicaciones_cuota ON aplicaciones_abono(cuota_id);
