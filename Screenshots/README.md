# Application Screenshots

Runtime screenshots captured from the live `batchportal` application running with Spring Boot (`http://localhost:8080`) and MongoDB (`localhost:27017`):

1. `Home-Page.png` — Initial portal UI (`http://localhost:8080`)
2. `Add-Record.png` — Creating a new batch record (`POST /batches` returning `201`)
3. `Display-Records.png` — Listing all stored batches (`GET /batches` returning `200`)
4. `Update-Record.png` — Updating an existing batch by ID (`PUT /batches/id/{myid}` returning `200`)
5. `Delete-Record.png` — Deleting a batch by ID (`DELETE /batches/id/{myid}` returning `204`)
