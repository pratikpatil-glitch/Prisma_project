1. INCLUDE
Method: GET
URL: http://localhost:3000/api/patients/relations/include
Body: None

2. SELECT
Method: GET
URL: http://localhost:3000/api/patients/relations/select
Body: None

3. NESTED READS
Method: GET
URL: http://localhost:3000/api/patients/relations/nested-reads/1
Body: None

4. NESTED CREATE
Method: POST
URL: http://localhost:3000/api/patients/1/appointments
Headers:
Content-Type: application/json

Body (raw → JSON):
{
  "date": "2026-12-15T10:30:00.000Z",
  "status": "SCHEDULED"
}

5. NESTED UPDATE
Method: PATCH
URL: http://localhost:3000/api/patients/1/appointments/1
Headers:
Content-Type: application/json

Body (raw → JSON):
{
  "status": "COMPLETED",
  "date": "2026-12-16T11:00:00.000Z"
}

6. NESTED DELETE
Method: DELETE
URL: http://localhost:3000/api/patients/1/appointments/1
Body: None

7. CONNECT DOCTOR
Method: PATCH
URL: http://localhost:3000/api/appointments/1/connect-doctor
Headers:
Content-Type: application/json

Body (raw → JSON):
{
  "doctorId": 2
}

8. DISCONNECT DOCTOR
Method: PATCH
URL: http://localhost:3000/api/appointments/1/disconnect-doctor
Body: None