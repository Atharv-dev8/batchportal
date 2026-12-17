# API Documentation

Base URL: `http://localhost:8080`

All batch endpoints accept and return `application/json` payloads matching the `BatchEntry` document model.

---

## Endpoints Overview

| Method | Endpoint | Description | Success Status | Error / Empty Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/Check` | Application health check | `200 OK` | — |
| `GET` | `/batches` | Retrieve all batch entries | `200 OK` | `404 Not Found` |
| `GET` | `/batches/id/{myid}` | Retrieve a batch entry by MongoDB `ObjectId` | `200 OK` | `404 Not Found` |
| `POST` | `/batches` | Create a new batch entry | `201 Created` | `400 Bad Request` |
| `PUT` | `/batches/id/{myid}` | Update `name` and `fees` of an existing batch entry | `200 OK` | `404 Not Found` |
| `DELETE` | `/batches/id/{myid}` | Delete a batch entry by `ObjectId` | `204 No Content` | `400 Bad Request` (invalid ID) |

---

## Endpoint Details

### 1. Health Check
- **Method & Path:** `GET /Check`
- **Controller:** `HealthCheck.Check()`
- **Description:** Verifies that the Spring Boot server is running.

**Sample Request:**
```bash
curl -X GET http://localhost:8080/Check
```

**Sample Response (`200 OK`):**
```text
Marvellous Full Stack Portal is Live
```

---

### 2. Get All Batches
- **Method & Path:** `GET /batches`
- **Controller:** `BatchEntryController.getAll()`
- **Description:** Returns all documents stored in the `BatchDetails` collection. Returns `404 Not Found` if no records exist.

**Sample Request:**
```bash
curl -X GET http://localhost:8080/batches
```

**Sample Response (`200 OK`):**
```json
[
  {
    "id": "6761c5a0e4b01a2b3c4d5e6f",
    "name": "PPA",
    "fees": 21000
  }
]
```

> **Note:** `BatchEntry.id` uses `@JsonSerialize(using = ToStringSerializer.class)` so MongoDB `ObjectId` serializes directly as its 24-character hexadecimal string.

---

### 3. Get Batch by ID
- **Method & Path:** `GET /batches/id/{myid}`
- **Controller:** `BatchEntryController.getBatchEntryById(@PathVariable ObjectId myid)`
- **Path Parameter:** `myid` — Valid 24-character hexadecimal MongoDB `ObjectId`.

**Sample Request:**
```bash
curl -X GET http://localhost:8080/batches/id/6761c5a0e4b01a2b3c4d5e6f
```

**Sample Response (`200 OK`):**
```json
{
  "id": "6761c5a0e4b01a2b3c4d5e6f",
  "name": "PPA",
  "fees": 21000
}
```

**Not Found Response (`404 Not Found`):** Empty body when no document matches `myid`.

---

### 4. Create Batch Entry
- **Method & Path:** `POST /batches`
- **Controller:** `BatchEntryController.createEntry(@RequestBody BatchEntry myentry)`
- **Description:** Inserts a new `BatchEntry` document into MongoDB.

**Sample Request:**
```bash
curl -X POST http://localhost:8080/batches \
  -H "Content-Type: application/json" \
  -d '{
    "name": "PPA",
    "fees": 21000
  }'
```

**Sample Response (`201 Created`):**
```json
{
  "id": "6761c5a0e4b01a2b3c4d5e6f",
  "name": "PPA",
  "fees": 21000
}
```

**Error Response (`400 Bad Request`):** Returned if persistence or request parsing throws an exception.

---

### 5. Update Batch Entry by ID
- **Method & Path:** `PUT /batches/id/{myid}`
- **Controller:** `BatchEntryController.updateEntryById(@PathVariable ObjectId myid, @RequestBody BatchEntry myentry)`
- **Description:** Looks up an existing record by `myid` and updates its `name` and `fees`.

**Sample Request:**
```bash
curl -X PUT http://localhost:8080/batches/id/6761c5a0e4b01a2b3c4d5e6f \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Logic Building",
    "fees": 24000
  }'
```

**Sample Response (`200 OK`):**
```json
{
  "id": "6761c5a0e4b01a2b3c4d5e6f",
  "name": "Logic Building",
  "fees": 24000
}
```

**Not Found Response (`404 Not Found`):** Returned if `myid` does not exist in `BatchDetails`.

---

### 6. Delete Batch Entry by ID
- **Method & Path:** `DELETE /batches/id/{myid}`
- **Controller:** `BatchEntryController.deleteEntryById(@PathVariable ObjectId myid)`
- **Description:** Deletes the document matching `myid` from MongoDB.

**Sample Request:**
```bash
curl -X DELETE http://localhost:8080/batches/id/6761c5a0e4b01a2b3c4d5e6f
```

**Sample Response (`204 No Content`):** Empty body upon completion.
