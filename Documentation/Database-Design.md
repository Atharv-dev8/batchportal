# Database Design

## Database Configuration

Configured in `Backend/src/main/resources/application.properties`:

```properties
spring.application.name=batchportal
spring.mongodb.uri = mongodb://localhost:27017/MarvellousFullStackXX
```

- **Database Engine:** MongoDB (NoSQL document database)
- **Host / Port:** `localhost:27017`
- **Database Name:** `MarvellousFullStackXX`
- **Collection Name:** `BatchDetails` (mapped via `@Document(collection = "BatchDetails")` in `BatchEntry.java`)

---

## Document Schema: `BatchDetails`

Entity class: `com.marvellous.batchportal.model.BatchEntry`

| Field | Java Type | BSON Type | Description |
| :--- | :--- | :--- | :--- |
| `id` | `org.bson.types.ObjectId` | `ObjectId` (`_id`) | Unique MongoDB document identifier |
| `name` | `String` | `String` | Name of the batch (e.g., `"PPA"`, `"Logic Building"`) |
| `fees` | `int` | `Int32` | Batch fee amount |

---

## Sample MongoDB Document

```json
{
  "_id": {
    "$oid": "6761c5a0e4b01a2b3c4d5e6f"
  },
  "name": "PPA",
  "fees": 21000,
  "_class": "com.marvellous.batchportal.model.BatchEntry"
}
```

---

## Repository Layer Mapping

`BatchEntryRepository` extends `MongoRepository<BatchEntry, ObjectId>`, which provides built-in persistence methods used by `BatchEntryService`:

| Service Method | Repository Method | Database Operation |
| :--- | :--- | :--- |
| `saveEntry(BatchEntry)` | `save(batchEntry)` | Insert new document or update existing document by `_id` |
| `getAll()` | `findAll()` | Query all documents in `BatchDetails` |
| `findById(ObjectId)` | `findById(id)` | Query single document by `_id` |
| `deleteById(ObjectId)` | `deleteById(id)` | Delete document matching `_id` |
