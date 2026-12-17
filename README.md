# Batch Portal (`batchportal`)

## Project Overview

**Batch Portal (`batchportal`)** is a full stack web application developed using **Spring Boot**, **MongoDB**, **HTML**, **CSS**, and **JavaScript**. It demonstrates end-to-end communication between the frontend UI, RESTful backend API, and NoSQL database for managing training institute batch records (batch name and fees).

---

## Features

- **Interactive Web Interface:** Responsive HTML/CSS/JavaScript frontend served directly at `http://localhost:8080/` using the Fetch API.
- **Health Check Endpoint:** Verify live server status via `GET /Check`.
- **Create Batch Record:** Add new batch entries (`name`, `fees`) to MongoDB via `POST /batches`.
- **Retrieve All & Search by ID:** Fetch all stored batch documents (`GET /batches`) or look up a single batch by MongoDB `ObjectId` (`GET /batches/id/{myid}`).
- **Update Batch Record:** Modify an existing batch's `name` and `fees` via `PUT /batches/id/{myid}`.
- **Delete Batch Record:** Remove a batch document by `ObjectId` via `DELETE /batches/id/{myid}`.
- **Layered Architecture & CORS:** Clean separation across Controller, Service, Repository, and Model layers with `@CrossOrigin` support.
- **HTTP Status Handling:** Uses `ResponseEntity` for proper status codes (`200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `404 Not Found`).

---

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript (Fetch API)
- **Backend Language:** Java 21
- **Framework:** Spring Boot `4.2.0` (Spring WebMVC, Spring Data MongoDB)
- **Database:** MongoDB
- **Libraries / Utilities:** Lombok, Jackson (`ToStringSerializer`)
- **Build Tool:** Maven (with Maven Wrapper `mvnw` / `mvnw.cmd`)
- **API Testing Tool:** Postman, `curl`
- **Version Control:** Git & GitHub

---

## System Architecture

![System Architecture](Documentation/Architecture.png)

```text
User Interface
        │
        ▼
HTML, CSS and JavaScript (Frontend/index.html, style.css, script.js)
        │
        ▼
HTTP Request / REST API (Fetch API / Postman -> Port 8080)
        │
        ▼
Spring Boot Controller (BatchEntryController, HealthCheck)
        │
        ▼
Service Layer (BatchEntryService)
        │
        ▼
Repository Layer (BatchEntryRepository extends MongoRepository)
        │
        ▼
MongoDB Database (MarvellousFullStackXX -> Collection: BatchDetails)
```

---

## Project Structure

```text
batchportal/
├── Backend/
│   ├── .mvn/wrapper/                        # Maven Wrapper configuration
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/marvellous/batchportal/
│   │   │   │   ├── BatchPortalApplication.java          # Spring Boot main application class
│   │   │   │   ├── model/
│   │   │   │   │   └── BatchEntry.java                  # MongoDB document model (BatchDetails)
│   │   │   │   ├── repository/
│   │   │   │   │   └── BatchEntryRepository.java        # Spring Data MongoRepository interface
│   │   │   │   ├── service/
│   │   │   │   │   └── BatchEntryService.java           # Business logic & CRUD service layer
│   │   │   │   └── controller/
│   │   │   │       ├── BatchEntryController.java        # REST CRUD controller (/batches)
│   │   │   │       └── HealthCheck.java                 # Server health endpoint (/Check)
│   │   │   └── resources/
│   │   │       └── application.properties               # Application name, static path & MongoDB URI
│   │   └── test/
│   │       └── java/com/marvellous/batchportal/
│   │           └── BatchPortalApplicationTests.java     # Spring Boot context load test
│   ├── mvnw / mvnw.cmd                      # Maven Wrapper scripts (Linux/macOS & Windows)
│   └── pom.xml                              # Maven project configuration and dependencies
├── Frontend/
│   ├── index.html                           # Portal web interface (CRUD & status view)
│   ├── style.css                            # Responsive UI stylesheet
│   └── script.js                            # Fetch API integration with backend REST endpoints
├── Documentation/
│   ├── Architecture.png                     # System architecture flow diagram
│   ├── API-Documentation.md                 # Complete REST API endpoint reference
│   └── Database-Design.md                   # MongoDB collection and document schema
├── Postman/
│   └── Portal.postman_collection.json       # Importable Postman collection for all endpoints
├── Screenshots/
│   └── README.md                            # Checklist & naming guide for application screenshots
├── .gitattributes                           # Line-ending rules for mvnw / mvnw.cmd
├── .gitignore                               # Ignored build/IDE files (target/, .idea/, HELP.md)
└── README.md                                # Project documentation
```

---

## Prerequisites

- **Java Development Kit (JDK):** Version 21 or higher
- **MongoDB Server:** Running locally on `mongodb://localhost:27017`
- **Maven:** Included via Maven Wrapper (`./mvnw` or `mvnw.cmd`), or Maven 3.9+ installed globally
- **API Client (Optional):** Postman or `curl` for testing endpoints

---

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Atharv-dev8/batchportal.git
   cd batchportal
   ```

2. **Ensure MongoDB is running locally** on port `27017` (configured in `Backend/src/main/resources/application.properties`):
   ```properties
   spring.application.name=batchportal
   spring.mongodb.uri = mongodb://localhost:27017/MarvellousFullStackXX
   ```

3. **Compile and verify the backend project using Maven Wrapper:**
   - On Linux / macOS:
     ```bash
     cd Backend
     ./mvnw clean compile
     ```
   - On Windows:
     ```cmd
     cd Backend
     mvnw.cmd clean compile
     ```

---

## Execution

1. **Start the Spring Boot application from `Backend/`:**
   - On Linux / macOS:
     ```bash
     cd Backend
     ./mvnw spring-boot:run
     ```
   - On Windows:
     ```cmd
     cd Backend
     mvnw.cmd spring-boot:run
     ```

2. **Verify the application is running:**
   - Open the web interface in your browser at `http://localhost:8080/` (served from `Frontend/`).
   - Or check the health endpoint at `http://localhost:8080/Check`:
     ```bash
     curl http://localhost:8080/Check
     ```
     Expected output:
     ```text
     Marvellous Full Stack Portal is Live
     ```

---

## Sample Input and Output

Full request/response documentation is available in [Documentation/API-Documentation.md](Documentation/API-Documentation.md) and [Documentation/Database-Design.md](Documentation/Database-Design.md).

### 1. Create a Batch (`POST /batches`)
**Request Body:**
```json
{
  "name": "PPA",
  "fees": 21000
}
```
**Response (`201 Created`):**
```json
{
  "id": "6761c5a0e4b01a2b3c4d5e6f",
  "name": "PPA",
  "fees": 21000
}
```

### 2. Get All Batches (`GET /batches`)
**Response (`200 OK`):**
```json
[
  {
    "id": "6761c5a0e4b01a2b3c4d5e6f",
    "name": "PPA",
    "fees": 21000
  }
]
```

### 3. Get Batch by ID (`GET /batches/id/{myid}`)
**Request:** `GET http://localhost:8080/batches/id/6761c5a0e4b01a2b3c4d5e6f`  
**Response (`200 OK`):** Returns matching `BatchEntry` JSON (`404 Not Found` if absent).

### 4. Update Batch by ID (`PUT /batches/id/{myid}`)
**Request Body:**
```json
{
  "name": "Logic Building",
  "fees": 24000
}
```
**Response (`200 OK`):** Returns updated `BatchEntry` JSON (`404 Not Found` if ID does not exist).

### 5. Delete Batch by ID (`DELETE /batches/id/{myid}`)
**Request:** `DELETE http://localhost:8080/batches/id/6761c5a0e4b01a2b3c4d5e6f`  
**Response (`204 No Content`)**

---

## Screenshots

Save actual screenshots captured from your running application / Postman in the [`Screenshots/`](Screenshots/README.md) directory:

| Feature | Expected File | Endpoint Tested |
| :--- | :--- | :--- |
| Home Page / Health Check | [Home-Page.png](Screenshots/Home-Page.png) | `GET /Check` |
| Add Record | [Add-Record.png](Screenshots/Add-Record.png) | `POST /batches` |
| Display Records | [Display-Records.png](Screenshots/Display-Records.png) | `GET /batches` |
| Update Record | [Update-Record.png](Screenshots/Update-Record.png) | `PUT /batches/id/{myid}` |
| Delete Record | [Delete-Record.png](Screenshots/Delete-Record.png) | `DELETE /batches/id/{myid}` |

---

## Technical Concepts Implemented

- **Spring Boot & Auto-Configuration** (`@SpringBootApplication`)
- **REST API Design & HTTP Methods** (`@RestController`, `@RequestMapping`, `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`)
- **CRUD Operations** (Create, Read, Update, Delete on batch records)
- **Dependency Injection & Inversion of Control (IoC)** (`@Autowired`, `@Component`)
- **Spring Data MongoDB** (`MongoRepository<BatchEntry, ObjectId>`, `@Document`)
- **ResponseEntity & HTTP Status Codes** (`OK`, `CREATED`, `NO_CONTENT`, `BAD_REQUEST`, `NOT_FOUND`)
- **JavaScript Fetch API** (Frontend-to-backend asynchronous HTTP calls in `Frontend/script.js`)
- **JSON Serialization & Deserialization** (`@RequestBody`, `@PathVariable`, `ToStringSerializer`)
- **CORS Support** (`@CrossOrigin`)
- **Lombok Boilerplate Reduction** (`@Getter`, `@Setter`)
- **Exception Handling** (`try-catch` block on batch creation)
- **Layered Architecture** (Controller → Service → Repository → Model → MongoDB)
- **Maven Build Automation & Postman API Testing**

---

## Testing

1. **Postman Collection:**
   Import [`Postman/Portal.postman_collection.json`](Postman/Portal.postman_collection.json) into Postman, start the Spring Boot app and MongoDB, and run each request in sequence (update `{{batchId}}` with the created document's 24-character hex MongoDB `ObjectId`).
2. **Compile & Test via Maven:**
   ```bash
   cd Backend
   ./mvnw clean test-compile
   ./mvnw test   # Requires MongoDB running for @SpringBootTest context load
   ```

---

## Challenges and Learnings

- **Handling BSON `ObjectId` in REST Paths:** Learned how Spring converts 24-character hex strings in `@PathVariable ObjectId myid` and how MongoDB maps document `_id` fields to `org.bson.types.ObjectId`.
- **Consistent HTTP Status Codes:** Practiced returning explicit `ResponseEntity` status codes (`201`, `200`, `204`, `400`, `404`) rather than raw objects.
- **Layered Separation:** Structured the application into `controller`, `service`, `repository`, and `model` layers for maintainability.

---

## Limitations

- **No Authentication:** Endpoints are open without Spring Security or JWT protection.
- **Basic Backend Validation:** While the frontend validates inputs, backend requests do not yet enforce Bean Validation (`@Valid`, `@NotBlank`, `@Positive`).
- **Delete Behavior:** `DELETE /batches/id/{myid}` returns `204 No Content` directly without verifying beforehand whether the ID exists.

---

## Future Enhancements

- Add Bean Validation (`jakarta.validation`) and centralized exception handling (`@RestControllerAdvice`).
- Add search, filtering, and pagination support on the backend API.
- Integrate Spring Security / JWT authentication and Docker Compose support for Spring Boot + MongoDB.

---

## Author

- **Name:** Atharv Mahadik
- **GitHub:** [Atharv-dev8](https://github.com/Atharv-dev8)
- **LinkedIn:** [Add LinkedIn Profile URL]
- **Email:** [atharvofficial917@gmail.com](mailto:atharvofficial917@gmail.com)

---

## Acknowledgements

- Classroom guidance and project foundation from **Marvellous Infosystems** (Piyush Khairnar).
- Official [Spring Boot](https://spring.io/projects/spring-boot) and [Spring Data MongoDB](https://spring.io/projects/spring-data-mongodb) documentation.
