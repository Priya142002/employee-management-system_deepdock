# Architecture Documentation

## System Architecture Overview

The Employee Management System follows a modern three-tier architecture pattern with clear separation of concerns between frontend, backend, and database layers.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                           │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   React Frontend (Vite)                  │  │
│  │                                                           │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │           User Interface Layer                     │  │  │
│  │  │  • EmployeeForm.jsx - Add/Edit employees          │  │  │
│  │  │  • EmployeeList.jsx - Display employees           │  │  │
│  │  │  • App.jsx - Main application component           │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                                                           │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │           Service Layer (Axios)                    │  │  │
│  │  │  • employeeService.js - API integration           │  │  │
│  │  │  • HTTP requests to backend                       │  │  │
│  │  │  • Response handling                              │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                                                           │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │           State Management                         │  │  │
│  │  │  • React Hooks (useState, useEffect)              │  │  │
│  │  │  • Component props                                │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↕ HTTPS/HTTP
                       (CORS Enabled)
┌─────────────────────────────────────────────────────────────────┐
│                   Spring Boot Backend (Port 8080)               │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           REST API Layer (Controllers)                  │  │
│  │                                                          │  │
│  │  ├─ EmployeeController.java                            │  │
│  │  │  ├─ GET /api/employees                              │  │
│  │  │  ├─ GET /api/employees/{id}                         │  │
│  │  │  ├─ POST /api/employees                             │  │
│  │  │  ├─ PUT /api/employees/{id}                         │  │
│  │  │  ├─ DELETE /api/employees/{id}                      │  │
│  │  │  └─ GET /api/employees/department/{dept}            │  │
│  │  │                                                      │  │
│  │  └─ GlobalExceptionHandler.java                        │  │
│  │     └─ Error handling & response formatting            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Business Logic Layer (Services)              │  │
│  │                                                          │  │
│  │  ├─ EmployeeService.java                              │  │
│  │  │  ├─ getAllEmployees()                              │  │
│  │  │  ├─ getEmployeeById(id)                            │  │
│  │  │  ├─ createEmployee(DTO)                            │  │
│  │  │  ├─ updateEmployee(id, DTO)                        │  │
│  │  │  ├─ deleteEmployee(id)                             │  │
│  │  │  └─ getEmployeesByDepartment(dept)                 │  │
│  │  │                                                     │  │
│  │  └─ Business rule validation                          │  │
│  │     └─ Data transformation (Entity ↔ DTO)             │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │       Data Access Layer (Repositories)                 │  │
│  │                                                          │  │
│  │  ├─ EmployeeRepository.java (extends JpaRepository)    │  │
│  │  │  ├─ findById(id)                                   │  │
│  │  │  ├─ findAll()                                      │  │
│  │  │  ├─ save(entity)                                  │  │
│  │  │  ├─ delete(entity)                                │  │
│  │  │  ├─ findByEmail(email)                            │  │
│  │  │  ├─ findByDepartment(dept)                        │  │
│  │  │  └─ findByPosition(position)                      │  │
│  │  │                                                     │  │
│  │  └─ JPA/Hibernate ORM handling                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Data Models (Entities & DTOs)                │  │
│  │                                                          │  │
│  │  ├─ Employee.java (JPA Entity)                         │  │
│  │  │  └─ Maps to 'employees' table                      │  │
│  │  │                                                     │  │
│  │  ├─ EmployeeDTO.java                                  │  │
│  │  │  └─ Data Transfer Object for API                  │  │
│  │  │                                                     │  │
│  │  ├─ ResourceNotFoundException.java                    │  │
│  │  │  └─ Custom exception for not found                │  │
│  │  │                                                     │  │
│  │  └─ GlobalExceptionHandler.java                       │  │
│  │     └─ Centralized error handling                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↕ JDBC
┌─────────────────────────────────────────────────────────────────┐
│              MySQL Database (Port 3306)                         │
│                                                                  │
│  Database: employee_db                                          │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  employees TABLE                         │  │
│  │                                                          │  │
│  │  ┌─────────┬──────────┬──────────────────────────────┐  │  │
│  │  │ Column  │  Type    │      Description            │  │  │
│  │  ├─────────┼──────────┼──────────────────────────────┤  │  │
│  │  │ id      │ BIGINT   │ Primary Key, Auto-increment │  │  │
│  │  │ name    │ VARCHAR  │ Employee name (required)    │  │  │
│  │  │ email   │ VARCHAR  │ Email (required, unique)    │  │  │
│  │  │ dept    │ VARCHAR  │ Department (required)       │  │  │
│  │  │ position│ VARCHAR  │ Job position                │  │  │
│  │  │ phone   │ VARCHAR  │ Contact number              │  │  │
│  │  │ salary  │ DECIMAL  │ Annual salary               │  │  │
│  │  │ created_at│ TS     │ Creation timestamp          │  │  │
│  │  │ updated_at│ TS     │ Last update timestamp       │  │  │
│  │  └─────────┴──────────┴──────────────────────────────┘  │  │
│  │                                                          │  │
│  │  Indexes: PRIMARY KEY (id), UNIQUE (email)              │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Components

#### 1. App.jsx (Main Component)
- **Purpose**: Root component managing application state
- **Responsibilities**:
  - State management (employees, loading, error, success)
  - Tab navigation (list vs form)
  - API coordination
  - Error/success message handling

#### 2. EmployeeList.jsx
- **Purpose**: Display employees in table format
- **Props**:
  - `employees`: Array of employee objects
  - `loading`: Boolean loading state
  - `onDelete`: Delete callback
  - `onEdit`: Edit callback
  - `onRefresh`: Refresh callback

#### 3. EmployeeForm.jsx
- **Purpose**: Create/Edit employee form
- **Props**:
  - `employee`: Employee object (null for create)
  - `onCreate`: Create callback
  - `onUpdate`: Update callback
  - `onCancel`: Cancel callback
- **Features**:
  - Form validation
  - Error messages
  - Loading states

#### 4. employeeService.js (Service)
- **Purpose**: Axios configuration and API calls
- **Methods**:
  - `getAllEmployees()`
  - `getEmployeeById(id)`
  - `createEmployee(data)`
  - `updateEmployee(id, data)`
  - `deleteEmployee(id)`
  - `getEmployeesByDepartment(dept)`

### Backend Components

#### 1. EmployeeController.java
- **Purpose**: REST API endpoints
- **Endpoints**:
  - GET, POST, PUT, DELETE for employee operations
  - Filtering by department
  - Error handling and response formatting

#### 2. EmployeeService.java
- **Purpose**: Business logic implementation
- **Responsibilities**:
  - CRUD operations
  - Email validation
  - Entity-DTO conversion
  - Business rule enforcement

#### 3. EmployeeRepository.java
- **Purpose**: Data access abstraction
- **Extends**: JpaRepository<Employee, Long>
- **Custom Methods**:
  - `findByEmail(email)`
  - `findByDepartment(dept)`
  - `findByPosition(position)`

#### 4. Employee.java (Entity)
- **Purpose**: JPA entity mapping to database
- **Annotations**:
  - `@Entity`: Maps to database table
  - `@Table`: Table configuration
  - `@Id`, `@GeneratedValue`: Primary key
  - `@Column`: Column configurations
  - `@PrePersist`, `@PreUpdate`: Lifecycle hooks

#### 5. EmployeeDTO.java
- **Purpose**: Data transfer between layers
- **Used For**:
  - API request/response payloads
  - Separating entity from API contract

#### 6. Exception Handlers
- **ResourceNotFoundException.java**: Custom exception
- **GlobalExceptionHandler.java**: Centralized error handling

## Data Flow

### Create Employee Flow

```
1. User fills form in EmployeeForm.jsx
           ↓
2. Form validation (EmployeeForm.jsx)
           ↓
3. onClick handler calls onCreate() callback
           ↓
4. App.jsx calls employeeService.createEmployee()
           ↓
5. Axios sends POST /api/employees with JSON data
           ↓
6. EmployeeController receives request
           ↓
7. Controller calls EmployeeService.createEmployee()
           ↓
8. Service validates email uniqueness
           ↓
9. Service converts DTO to Entity
           ↓
10. Service calls EmployeeRepository.save()
           ↓
11. Hibernate persists to MySQL database
           ↓
12. Repository returns saved Entity
           ↓
13. Service converts Entity to DTO
           ↓
14. Controller returns 201 response with DTO
           ↓
15. Axios receives response
           ↓
16. App.jsx updates employees state
           ↓
17. EmployeeList.jsx re-renders with new employee
           ↓
18. User sees success message and new employee in list
```

### Read Employee Flow

```
1. Page loads or user clicks refresh
           ↓
2. App.jsx calls useEffect hook
           ↓
3. Calls employeeService.getAllEmployees()
           ↓
4. Axios sends GET /api/employees
           ↓
5. EmployeeController receives request
           ↓
6. Controller calls EmployeeService.getAllEmployees()
           ↓
7. Service calls EmployeeRepository.findAll()
           ↓
8. Hibernate queries MySQL database
           ↓
9. Repository returns List<Employee>
           ↓
10. Service converts each Entity to DTO
           ↓
11. Controller returns 200 response with List<DTO>
           ↓
12. Axios receives response
           ↓
13. App.jsx updates employees state
           ↓
14. EmployeeList.jsx re-renders with new data
```

## Technology Stack

### Frontend
- **Framework**: React 18.2
- **Build Tool**: Vite 4.5
- **HTTP Client**: Axios 1.5
- **UI Framework**: Bootstrap 5
- **Styling**: CSS3
- **Language**: JavaScript (ES6+)
- **Package Manager**: npm

### Backend
- **Framework**: Spring Boot 3.1.5
- **Language**: Java 17
- **Build Tool**: Maven
- **ORM**: Hibernate/JPA
- **Database Driver**: MySQL Connector/J
- **Data Validation**: Jakarta Persistence
- **Annotations**: Lombok (reduces boilerplate)

### Database
- **DBMS**: MySQL 8.0+
- **Driver**: MySQL Connector/J
- **Connection Pool**: HikariCP (included in Spring Boot)

## Design Patterns Used

### 1. MVC Pattern (Backend)
- **Model**: Entity and DTO classes
- **View**: JSON responses via Controller
- **Controller**: REST endpoints

### 2. Service Layer Pattern
- Separation of business logic from controller
- Reusable service methods
- Centralized validation

### 3. Repository Pattern
- Abstraction over data access
- JpaRepository provides common operations
- Easy to test and maintain

### 4. Component Pattern (Frontend)
- Reusable React components
- Props-based configuration
- Lifecycle management with hooks

### 5. DTO Pattern
- Separates entity from API contract
- Prevents exposing internal structures
- Enables validation at API layer

### 6. Exception Handling Pattern
- Custom exceptions for specific errors
- Global exception handler
- Consistent error response format

## Configuration Management

### Backend Configuration (application.properties)
- Database connection details
- JPA/Hibernate settings
- Server port (8080)
- Logging levels

### Frontend Configuration (Vite)
- Port configuration (5173)
- Proxy setup for API calls
- Build optimization settings

## Security Considerations

### Current Implementation
- CORS configured for localhost
- Input validation on both layers
- Exception handling for error messages

### Production Recommendations
- Enable HTTPS/TLS
- Implement authentication (JWT)
- Add authorization checks
- SQL injection prevention (using JPA)
- CSRF protection
- Rate limiting
- Request validation

## Performance Optimizations

### Backend
- Database connection pooling
- Lazy loading for relationships
- Query optimization
- Caching (can be added)

### Frontend
- Code splitting with Vite
- Lazy component loading (can be added)
- Optimized re-renders
- CSS minification

## Scalability Considerations

### Current Limitations
- Single instance deployment
- No load balancing
- No caching layer

### Future Improvements
- Docker containerization
- Kubernetes orchestration
- Redis caching
- Database replication
- Horizontal scaling

## Testing Architecture

### Backend Testing
- Unit tests for services
- Integration tests for repositories
- Controller tests with MockMvc

### Frontend Testing
- Component testing with React Testing Library
- Integration tests for flows
- Axios mocking for API calls

---

**Last Updated**: May 2024  
**Version**: 1.0.0
