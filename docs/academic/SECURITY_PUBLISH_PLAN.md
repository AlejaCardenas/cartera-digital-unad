# Plan de saneamiento previo a publicación pública

**Estado:** publicación en GitHub **detenida** hasta autorización explícita.

## Hallazgos

| # | Hallazgo | Severidad | En historial Git | En working tree |
|---|----------|-----------|------------------|-----------------|
| 1 | `.env` con `POSTGRES_PASSWORD` y `JWT_SECRET` reales | Alta | **No** (gitignored) | Local only |
| 2 | `.demo-credentials.local` con contraseñas de demo | Media | **No** (gitignored) | Local only |
| 3 | Contraseñas de semilla académica en `DemoDataLoader.java` (usuarios `@example.test`) | Baja–media (demo) | **Sí** | Sí |
| 4 | `docs/academic/source/*.pdf` y extracts con **nombres de integrantes** del grupo | Alta (datos personales) | **Sí** | Sí |
| 5 | Rutas absolutas con nombre de usuario local en informes | Baja | **Sí** (parcialmente corregido en HEAD pendiente) | En corrección |
| 6 | Tokens JWT en evidencias | — | Redactados (`***.sanitized.json`) | OK |

## Propuesta recomendada (sin force-push a remotos existentes)

No hay remoto `origin` aún; el primer push público debe salir **ya saneado**.

### Paso A — Conservar historial funcional limpio

1. Crear rama de respaldo local completa: `backup/pre-publish-full-history`.
2. Quitar del árbol y del historial público:
   - `docs/academic/source/` (PDFs y extracts con datos personales)
   - Cualquier mención residual de rutas absolutas sensibles (ya redactadas en docs)
3. Usar `git filter-repo` (o equivalente) **solo en local** antes del primer push:

```bash
git checkout -b backup/pre-publish-full-history
git filter-repo --path docs/academic/source/ --invert-paths --force
```

4. Verificar que `git log --all -- docs/academic/source` quede vacío en la rama a publicar.
5. Mantener los PDF en una carpeta **fuera del repo** o en la rama de respaldo no publicada.

### Paso B — Credenciales de demo en `DemoDataLoader`

**Opción B1 (recomendada para TRL 4 reproducible):** conservar contraseñas de semilla ficticia en código, documentarlas como *solo demo académica*, y dejar claro que no son secretos de producción.

**Opción B2:** leer contraseñas desde variables de entorno (`APP_SEED_*`) con defaults `change-me`, regenerar BD local y actualizar `.demo-credentials.local`. Requiere reescritura histórica si se quieren borrar del historial los literales actuales.

### Paso C — Publicación

1. Reautenticar GitHub (`gh auth refresh -h github.com`) con la cuenta autorizada.
2. Crear repo vacío `cartera-digital-unad` **privado** primero, revisar, luego hacer público — o público tras checklist.
3. `git remote add origin …` y `git push -u origin main` **sin** `--force` sobre repos ajenos (repo nuevo).
4. Verificar README, evidencias y ausencia de `docs/academic/source` en GitHub.

## Checklist pre-push

- [ ] `git ls-files | grep -E '\.env$|demo-credentials|docs/academic/source'` → vacío
- [ ] `git grep` de valores reales de `.env` → vacío
- [ ] Servicios locales de demo **no** detenidos
- [ ] Cuenta `gh` confirmada por el propietario del repo
