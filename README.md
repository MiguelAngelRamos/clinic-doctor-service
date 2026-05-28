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
