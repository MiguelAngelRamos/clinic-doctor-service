# clinic-doctor-service

Microservicio de médicos y especialidades de la **Clinic App**.

Responsabilidad única: gestionar el perfil del médico y el catálogo de especialidades (bounded context único).

## Por qué specialties vive aquí y no en su propio servicio

Una especialidad sin médico no tiene razón de existir como entidad autónoma. El dominio "médico" incluye sus especialidades — son el mismo bounded context. Separarlos introduciría acoplamiento artificial.

## Endpoints

| Método | Ruta | Rol | Descripción |
|--------|------|-----|-------------|
| `GET` | `/specialties/health` | Público | Health check K8s |
| `GET` | `/specialties` | Autenticado | Catálogo completo |
| `GET` | `/specialties/:id` | Autenticado | Una especialidad |
| `POST` | `/specialties` | ADMIN | Crear especialidad |
| `PATCH` | `/specialties/:id` | ADMIN | Actualizar |
| `DELETE` | `/specialties/:id` | ADMIN | Eliminar (falla si tiene médicos) |
| `GET` | `/doctors` | Autenticado | Directorio de médicos |
| `GET` | `/doctors/me` | Doctor | Mi perfil |
| `GET` | `/doctors/specialty/:id` | Autenticado | Médicos por especialidad |
| `GET` | `/doctors/:id` | Autenticado | Un médico |
| `POST` | `/doctors` | Doctor | Crear perfil (verifica en user-service) |
| `PATCH` | `/doctors/:id` | Admin/Doctor | Actualizar |
| `POST` | `/doctors/:id/specialties/:sid` | ADMIN | Asignar especialidad |
| `DELETE` | `/doctors/:id/specialties/:sid` | ADMIN | Desasignar especialidad |
| `DELETE` | `/doctors/:id` | ADMIN | Soft delete |

## Migraciones

### Desarrollo (sobre TypeScript, con ts-node y `ormconfig.ts`)

```bash
pnpm migration:run      # aplicar pendientes
pnpm migration:revert   # revertir la última
pnpm migration:show     # ver estado
```

### Producción / Docker (sobre código compilado)

La imagen de producción solo contiene `dist/` y `node_modules` (sin scripts de
pnpm). Tras desplegar, ejecuta las migraciones **manualmente** dentro del
contenedor usando el DataSource compilado `dist/database/data-source.js`:

```bash
node node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js
```

Las variables de entorno de BD (`DB_HOST`, `DB_PORT`, `DB_USERNAME`,
`DB_PASSWORD`, `DB_NAME`, `DB_SSL`) deben estar presentes en el contenedor.
No se ejecutan automáticamente al arrancar (`migrationsRun` está desactivado a
propósito) para mantener el control sobre cuándo se aplican.

## Kubernetes

```bash
kubectl create secret generic doctor-postgres-secret \
  --namespace clinic \
  --from-literal=POSTGRES_USER=doctor_svc_user \
  --from-literal=POSTGRES_PASSWORD=<PASSWORD> \
  --from-literal=POSTGRES_DB=doctor_db

kubectl apply -f k8s/doctor-service.yaml
kubectl get pods -n clinic -l app=doctor-service
```
