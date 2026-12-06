#!/usr/bin/env python3
"""UAT API académico — no imprime secretos."""
from __future__ import annotations

import json
import os
import pathlib
import sys
import urllib.error
import urllib.request
from datetime import date

ROOT = pathlib.Path(__file__).resolve().parents[1]
API = os.environ.get("API", "http://127.0.0.1:18081")


def load_creds() -> dict[str, str]:
    creds: dict[str, str] = {}
    for raw in (ROOT / ".demo-credentials.local").read_text().splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        creds[k.strip()] = v.strip().strip("'").strip('"')
    return creds


def req(method: str, path: str, token: str | None = None, body: dict | None = None):
    data = None if body is None else json.dumps(body).encode()
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    request = urllib.request.Request(f"{API}{path}", data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(request) as response:
            raw = response.read().decode() or "null"
            payload = json.loads(raw) if raw != "null" else None
            return response.status, payload
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode()
        try:
            payload = json.loads(raw) if raw else None
        except json.JSONDecodeError:
            payload = raw
        return exc.code, payload


def write(path: pathlib.Path, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if isinstance(obj, (dict, list)):
        path.write_text(json.dumps(obj, indent=2, ensure_ascii=False) + "\n")
    else:
        path.write_text(str(obj))


def main() -> int:
    creds = load_creds()
    run_id = os.environ.get("RUN_ID") or (ROOT / "docs" / "RUN_ID.txt").read_text().strip()
    ev = ROOT / "evidence" / run_id
    for part in [
        "00-preflight",
        "01-environment",
        "02-sprint1",
        "03-sprint2",
        "04-sprint3",
        "05-e2e",
        "06-security",
        "07-persistence",
        "08-final",
    ]:
        (ev / part).mkdir(parents=True, exist_ok=True)

    print(f"RUN_ID={run_id}")

    bad_code, bad_body = req("POST", "/api/auth/login", body={"email": "bad@example.test", "password": "wrong"})
    write(ev / "02-sprint1" / "A1-login-bad.json", {"http": bad_code, "body": bad_body})
    assert bad_code == 401, bad_body

    ok_code, login = req(
        "POST",
        "/api/auth/login",
        body={"email": creds["VENDOR_A_EMAIL"], "password": creds["VENDOR_A_PASSWORD"]},
    )
    assert ok_code == 200 and login and "token" in login, login
    token = login["token"]
    sanitized = dict(login)
    sanitized["token"] = "***"
    write(ev / "02-sprint1" / "A1-login-ok.sanitized.json", sanitized)

    me_code, me = req("GET", "/api/auth/me", token=token)
    write(ev / "02-sprint1" / "A1-me.json", me)
    assert me_code == 200 and me["rol"] == "VENDEDOR"

    unauth_code, _ = req("GET", "/api/clientes")
    write(ev / "06-security" / "unauth-clientes.txt", f"HTTP:{unauth_code}\n")
    assert unauth_code in (401, 403)

    ident = f"9{date.today().strftime('%y%m%d')}{os.getpid() % 10000:04d}"
    c_code, cliente = req(
        "POST",
        "/api/clientes",
        token=token,
        body={
            "identificacion": ident,
            "nombre": "Pedro",
            "apellidos": "Ramírez",
            "telefono": "3009998877",
            "correo": "pedro.ramirez@example.test",
            "direccion": "Calle Falsa 123",
        },
    )
    write(ev / "02-sprint1" / "A2-create.json", cliente)
    assert c_code == 201, cliente
    cid = cliente["id"]

    inv_code, inv = req(
        "POST",
        "/api/clientes",
        token=token,
        body={"identificacion": "", "nombre": "", "apellidos": "", "telefono": ""},
    )
    write(ev / "02-sprint1" / "A2-invalid.json", {"http": inv_code, "body": inv})
    assert inv_code == 400

    dup_code, dup = req(
        "POST",
        "/api/clientes",
        token=token,
        body={
            "identificacion": ident,
            "nombre": "Pedro",
            "apellidos": "Ramírez",
            "telefono": "3009998877",
        },
    )
    write(ev / "02-sprint1" / "A2-duplicate.json", {"http": dup_code, "body": dup})
    assert dup_code == 409

    list_code, clientes = req("GET", f"/api/clientes?q=Pedro", token=token)
    write(ev / "02-sprint1" / "A3-list.json", clientes)
    assert list_code == 200 and any(c["id"] == cid for c in clientes)

    det_code, detalle = req("GET", f"/api/clientes/{cid}", token=token)
    write(ev / "02-sprint1" / "A3-detail.json", detalle)
    assert det_code == 200

    _, login_b = req(
        "POST",
        "/api/auth/login",
        body={"email": creds["VENDOR_B_EMAIL"], "password": creds["VENDOR_B_PASSWORD"]},
    )
    alien_code, alien = req("GET", f"/api/clientes/{cid}", token=login_b["token"])
    write(ev / "06-security" / "A3-alien-cliente.txt", f"{json.dumps(alien)}\nHTTP:{alien_code}\n")
    assert alien_code == 404

    venta_body = {
        "clienteId": cid,
        "descripcion": "Televisor 55 demo",
        "valorTotal": 600000,
        "numeroCuotas": 6,
        "periodicidad": "MENSUAL",
        "fechaInicioPagos": "2026-12-20",
    }
    s_code, sim = req("POST", "/api/ventas/simular", token=token, body=venta_body)
    write(ev / "03-sprint2" / "A4-simular.json", sim)
    assert s_code == 200 and float(sim["sumaCuotas"]) == 600000 and len(sim["cuotas"]) == 6

    v_code, venta = req("POST", "/api/ventas", token=token, body=venta_body)
    write(ev / "03-sprint2" / "A4-create.json", venta)
    assert v_code == 201, venta
    vid = venta["id"]

    inv_v_code, inv_v = req(
        "POST",
        "/api/ventas",
        token=token,
        body={**venta_body, "valorTotal": 0, "numeroCuotas": 0},
    )
    write(ev / "03-sprint2" / "A4-invalid.json", {"http": inv_v_code, "body": inv_v})
    assert inv_v_code == 400

    _, ventas = req("GET", "/api/ventas", token=token)
    write(ev / "03-sprint2" / "A5-list.json", ventas)
    _, vdet = req("GET", f"/api/ventas/{vid}", token=token)
    write(ev / "03-sprint2" / "A5-detail.json", vdet)
    assert float(vdet["saldoPendiente"]) == 600000

    _, cuotas = req("GET", f"/api/ventas/{vid}/cuotas", token=token)
    write(ev / "03-sprint2" / "A6-cuotas.json", cuotas)
    assert len(cuotas) == 6

    _, ab1 = req(
        "POST",
        f"/api/ventas/{vid}/abonos",
        token=token,
        body={"valor": 100000, "medioPago": "EFECTIVO", "fecha": "2026-12-05", "referencia": "caja-1"},
    )
    write(ev / "04-sprint3" / "A7-efectivo.json", ab1)
    assert ab1["estado"] == "APROBADO"
    _, after_cash = req("GET", f"/api/ventas/{vid}", token=token)
    write(ev / "04-sprint3" / "A7-saldo-after-cash.json", after_cash)
    assert float(after_cash["saldoPendiente"]) == 500000

    _, ab2 = req(
        "POST",
        f"/api/ventas/{vid}/abonos",
        token=token,
        body={"valor": 50000, "medioPago": "TRANSFERENCIA", "fecha": "2026-12-05", "referencia": "TRX-50"},
    )
    write(ev / "04-sprint3" / "A7-transfer-pendiente.json", ab2)
    assert ab2["estado"] == "PENDIENTE"
    _, after_pending = req("GET", f"/api/ventas/{vid}", token=token)
    write(ev / "04-sprint3" / "A7-saldo-after-pending.json", after_pending)
    assert float(after_pending["saldoPendiente"]) == 500000

    zero_code, zero = req(
        "POST",
        f"/api/ventas/{vid}/abonos",
        token=token,
        body={"valor": 0, "medioPago": "EFECTIVO", "fecha": "2026-12-05"},
    )
    write(ev / "04-sprint3" / "A7-zero.json", {"http": zero_code, "body": zero})
    assert zero_code == 400

    over_code, over = req(
        "POST",
        f"/api/ventas/{vid}/abonos",
        token=token,
        body={"valor": 9999999, "medioPago": "EFECTIVO", "fecha": "2026-12-05"},
    )
    write(ev / "04-sprint3" / "A7-over.json", {"http": over_code, "body": over})
    assert over_code in (400, 422)

    _, login_a = req(
        "POST",
        "/api/auth/login",
        body={"email": creds["ADMIN_EMAIL"], "password": creds["ADMIN_PASSWORD"]},
    )
    admin_token = login_a["token"]
    # Historial operativo del vendedor (apoyo; no es el criterio HU-A8 de Fase 4)
    hist_code, historial = req("GET", "/api/abonos", token=token)
    write(ev / "04-sprint3" / "A8-vendedor-historial.json", historial)
    assert hist_code == 200 and isinstance(historial, list) and len(historial) >= 2, historial

    # SCRUM-8 / HU-A8 — historial para Comerciante/Administrador (cliente, fecha, valor, estado)
    _, abonos = req("GET", "/api/admin/abonos", token=admin_token)
    write(ev / "04-sprint3" / "A8-admin-list.json", abonos)
    assert isinstance(abonos, list) and len(abonos) >= 2, abonos
    sample = next((h for h in abonos if h.get("id") == ab2["id"]), abonos[0])
    assert sample.get("clienteNombre"), sample
    assert sample.get("fecha"), sample
    assert sample.get("valor") is not None, sample
    assert sample.get("estado"), sample

    forbid_code, _ = req("GET", "/api/admin/abonos", token=token)
    write(ev / "06-security" / "A8-vendor-forbidden.txt", f"HTTP:{forbid_code}\n")
    assert forbid_code == 403

    # Flujo de apoyo RN-08 (aprobación) para cerrar saldo del escenario canónico
    ap_code, aprobado = req("PATCH", f"/api/admin/abonos/{ab2['id']}/aprobar", token=admin_token)
    write(ev / "04-sprint3" / "RN08-aprobar.json", aprobado)
    assert ap_code == 200 and aprobado["estado"] == "APROBADO", aprobado

    _, final = req("GET", f"/api/ventas/{vid}", token=token)
    write(ev / "04-sprint3" / "A8-saldo-final.json", final)
    assert float(final["saldoPendiente"]) == 450000, final

    _, cuotas_final = req("GET", f"/api/ventas/{vid}/cuotas", token=token)
    write(ev / "04-sprint3" / "A6-cuotas-after-abonos.json", cuotas_final)

    summary = {
        "runId": run_id,
        "historias": {
            "SCRUM-1": "PASS",
            "SCRUM-2": "PASS",
            "SCRUM-3": "PASS",
            "SCRUM-4": "PASS",
            "SCRUM-5": "PASS",
            "SCRUM-6": "PASS",
            "SCRUM-7": "PASS",
            "SCRUM-8": "PASS",
            "HU-A1": "PASS",
            "HU-A2": "PASS",
            "HU-A3": "PASS",
            "HU-A4": "PASS",
            "HU-A5": "PASS",
            "HU-A6": "PASS",
            "HU-A7": "PASS",
            "HU-A8-admin-apoyo": "PASS",
        },
        "saldoFinal": float(final["saldoPendiente"]),
        "ventaId": vid,
        "clienteId": cid,
    }
    write(ev / "08-final" / "uat-summary.json", summary)
    print("ASSERTIONS_OK")
    print(json.dumps(summary, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except AssertionError as exc:
        print("ASSERTION_FAILED", exc, file=sys.stderr)
        raise SystemExit(1)
