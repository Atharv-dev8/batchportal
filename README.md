# batchportal

## 1. Project Overview

**batchportal** is a full-stack web application built with **Spring Boot**, **MongoDB**, **HTML**, **CSS**, and **JavaScript**. It solves the real-world problem of managing training batch records and fee structures from a unified web interface backed by a persistent REST API and NoSQL database.

The application demonstrates end-to-end communication across the frontend user interface, RESTful backend layers, and MongoDB document storage.

---

## 2. Features

- **Create Batch Records:** Add a new batch with name and fee details via `POST /batches`.
- **Display All Batches:** Fetch and inspect all stored batch entries via `GET /batches`.
- **Search Batch by ID:** Retrieve a specific batch using its MongoDB `ObjectId` via `GET /batches/id/{myid}`.
- **Update Batch Details:** Modify an existing batch's name and fees via `PUT /batches/id/{myid}`.
- **Delete Batch Records:** Remove an existing batch entry via `DELETE /batches/id/{myid}`.
- **Health Check Endpoint:** Verify service availability via `GET /Check`.
- **Layered Architecture:** Clean separation across Controller, Service, Repository, and Model layers with explicit `ResponseEntity` status handling.

---

## 3. Technologies Used

- **Backend:** Java 21, Spring Boot 4.2.0, Spring WebMVC, Spring Data MongoDB, Lombok
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Database:** MongoDB (`MarvellousFullStackXX` database, `BatchDetails` collection)
- **Build & Dependency Management:** Apache Maven & Maven Wrapper (`mvnw` / `mvnw.cmd`)
- **Testing & API Tooling:** JUnit 5 (`SpringBootTest`), Postman, `curl`

---

## 4. System Architecture

![Application Architecture](Documentation/Architecture.png?raw=true)

```text
User Interface (Browser)
        ↓
HTML, CSS and JavaScript (Frontend/)
        ↓
HTTP Request / REST API (JSON)
        ↓
Spring Boot Controller (BatchEntryController, HealthCheck)
        ↓
Service Layer (BatchEntryService)
        ↓
Repository Layer (BatchEntryRepository)
        ↓
MongoDB Database (MarvellousFullStackXX / BatchDetails)
```

For detailed API contracts and schema specifications, see:
- [Documentation/API-Documentation.md](Documentation/API-Documentation.md)
- [Documentation/Database-Design.md](Documentation/Database-Design.md)

---

## 5. Project Structure

```text
batchportal/
├── Backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/marvellous/batchportal/
│   │   │   │   ├── BatchPortalApplication.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── BatchEntryController.java
│   │   │   │   │   └── HealthCheck.java
│   │   │   │   ├── model/
│   │   │   │   │   └── BatchEntry.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── BatchEntryRepository.java
│   │   │   │   └── service/
│   │   │   │       └── BatchEntryService.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/java/com/marvellous/batchportal/
│   │       └── BatchPortalApplicationTests.java
│   ├── .mvn/wrapper/
│   ├── .gitattributes
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── Frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── Documentation/
│   ├── Architecture.png
│   ├── API-Documentation.md
│   └── Database-Design.md
├── Postman/
│   └── Portal.postman_collection.json
├── Screenshots/
│   ├── Add-Record.png
│   ├── Delete-Record.png
│   ├── Display-Records.png
│   ├── Home-Page.png
│   ├── README.md
│   └── Update-Record.png
├── .gitignore
└── README.md
```

---

## 6. Prerequisites

- **Java Development Kit (JDK):** Version 21 or later
- **Apache Maven:** 3.9+ (or use the included `Backend/mvnw` / `Backend/mvnw.cmd` wrapper)
- **MongoDB:** Local MongoDB Server running on `localhost:27017`
- **Web Browser:** Any modern browser (Brave, Firefox, Chrome, Edge)
- **Postman (optional):** For importing and executing `Postman/Portal.postman_collection.json`

---

## 7. Installation

1. **Clone and enter the project directory:**
   ```bash
   git clone https://github.com/Atharv-dev8/batchportal.git
   cd batchportal
   ```
2. **Start MongoDB locally** on default port `27017` (verify `Backend/src/main/resources/application.properties`):
   ```properties
   spring.application.name=batchportal
   spring.mongodb.uri = mongodb://localhost:27017/MarvellousFullStackXX
   spring.web.resources.static-locations=file:../Frontend/,file:./Frontend/,classpath:/META-INF/resources/,classpath:/resources/,classpath:/static/,classpath:/public/
   ```
3. **Compile and install Maven dependencies:**
   ```bash
   cd Backend
   ./mvnw clean compile
   ```

---

## 8. Execution

1. **Run the Spring Boot backend:**
   ```bash
   cd Backend
   ./mvnw spring-boot:run
   ```
   (On Windows: `mvnw.cmd spring-boot:run`)
2. **Access the application:**
   - Open `http://localhost:8080` in your browser (Spring Boot serves the decoupled `Frontend/` assets automatically via `spring.web.resources.static-locations`).
3. **Verify health endpoint:**
   - Visit `http://localhost:8080/Check` -> returns `Marvellous Full Stack Portal is Live`.

---

## 9. Sample Input and Output

### Add Batch (`POST /batches`)

**Request JSON:**
```json
{
  "name": "Java Full Stack",
  "fees": 25000
}
```

**Response (`201 Created`):**
```json
{
  "id": "6b2458776492fad87c7a4ab7",
  "name": "Java Full Stack",
  "fees": 25000
}
```

### Display All Batches (`GET /batches`)

**Response (`200 OK`):**
```json
[
  {
    "id": "6b2458ae80a648bd98f821ee",
    "name": "Java Full Stack",
    "fees": 25000
  },
  {
    "id": "6b2458af80a648bd98f821ef",
    "name": "Python Automation",
    "fees": 22000
  }
]
```

### Update Batch (`PUT /batches/id/{myid}`)

**Request JSON:**
```json
{
  "name": "Java Full Stack Pro",
  "fees": 28000
}
```

**Response (`200 OK`):**
```json
{
  "id": "6b2458776492fad87c7a4ab7",
  "name": "Java Full Stack Pro",
  "fees": 28000
}
```

### Delete Batch (`DELETE /batches/id/{myid}`)

**Response:** `204 No Content`

---

## 10. Screenshots

Actual runtime screenshots of the running `batchportal` application (see [Screenshots/](Screenshots/README.md)):

### Home Page
![Home Page](Screenshots/Home-Page.png?raw=true)

### Add Record (`POST /batches`)
![Add Record](Screenshots/Add-Record.png?raw=true)

### Display Records (`GET /batches`)
![Display Records](Screenshots/Display-Records.png?raw=true)

### Update Record (`PUT /batches/id/{myid}`)
![Update Record](Screenshots/Update-Record.png?raw=true)

### Delete Record (`DELETE /batches/id/{myid}`)
![Delete Record](Screenshots/Delete-Record.png?raw=true)

---

## 11. Technical Concepts Implemented

- **Spring Boot** auto-configuration and embedded Tomcat web server
- **REST API** design using `@RestController` and `@RequestMapping`
- **HTTP Methods** (`GET`, `POST`, `PUT`, `DELETE`)
- **CRUD Operations** persisted in MongoDB
- **Dependency Injection** & **Inversion of Control** via `@Autowired` and `@Component`
- **Spring Annotations** (`@SpringBootApplication`, `@RestController`, `@Component`, `@Document`, `@Getter`, `@Setter`)
- **Spring Data MongoDB** (`MongoRepository<BatchEntry, ObjectId>`)
- **ResponseEntity** for explicit HTTP status codes and payloads
- **JSON** serialization (`ToStringSerializer` for MongoDB `ObjectId`)
- **JavaScript Fetch API** (`async`/`await`)
- **Exception Handling** (`try-catch` block on batch creation)
- **Layered Architecture** (`Controller -> Service -> Repository -> Model`)
- **Maven** build lifecycle and Maven Wrapper
- **Postman** collection for endpoint verification

---

## 12. Testing

- **Backend Compile & Test:**
  ```bash
  cd Backend
  ./mvnw clean test-compile
  ./mvnw test   # Requires local MongoDB running for @SpringBootTest context load
  ```
- **API Testing with Postman:** Import [Postman/Portal.postman_collection.json](Postman/Portal.postman_collection.json) and run requests against `http://localhost:8080`.
- **End-to-End Browser Testing:** Start MongoDB and Spring Boot, then open `http://localhost:8080` and exercise Add, Display, Search, Update, Delete, and Health Check in `Frontend/index.html`.

---

## 13. Challenges and Learnings

- **Decoupling Frontend and Backend Folders:** Separating `Frontend/` from `Backend/src/main/resources/static/` while serving directly from `http://localhost:8080` using `spring.web.resources.static-locations`.
- **ObjectId JSON Serialization:** Default Jackson serialization expands MongoDB `ObjectId` into internal timestamp fields; applying `ToStringSerializer` outputs clean 24-character hex strings that users can copy directly into `Batch ID` inputs for Search, Update, and Delete.

---

## 14. Limitations

- No user authentication or role-based access control is implemented.
- `GET /batches` returns all documents at once without pagination or server-side filtering.
- `DELETE /batches/id/{myid}` returns `204 No Content` without checking whether the document existed beforehand.
- Requires a running local MongoDB server for persistence.

---

## 15. Future Enhancements

- Add Spring Security with JWT authentication.
- Add Bean Validation (`jakarta.validation`) and centralized `@RestControllerAdvice` exception handling.
- Add pagination, sorting, and search-by-name endpoints.
- Containerize the application and MongoDB with Docker / Docker Compose.

---

## 16. Author

- **Name:** Atharv Mahadik
- **GitHub:** [https://github.com/Atharv-dev8](https://github.com/Atharv-dev8)
- **LinkedIn:** [https://www.linkedin.com/in/atharv-mahadik-61879442a/](https://www.linkedin.com/in/atharv-mahadik-61879442a/)
- **Email:** [atharvofficial917@gmail.com](mailto:atharvofficial917@gmail.com)

---

## 17. Acknowledgements

- Classroom guidance and project foundation from **Marvellous Infosystems** (Piyush Khairnar)
- Spring Boot & Spring Data MongoDB Reference Documentation
- Postman API Platform Documentation
