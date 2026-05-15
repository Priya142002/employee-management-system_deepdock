# Complete Module Reference Guide

## 📦 Every Module Explained With Running Instructions

---

## BACKEND MODULES

### 1. Main Application Entry Point
**File**: `backend/src/main/java/com/deepdock/ems/EmployeeManagementApplication.java`

**Purpose**: Spring Boot application entry point with CORS configuration

**How to Run**:
```bash
cd backend
mvn spring-boot:run
```

**Runs on**: http://localhost:8080

**Functions**:
- `main()` - Starts the Spring Boot application
- `corsConfigurer()` - Configures CORS for frontend communication

---

### 2. Controller Layer
**File**: `backend/src/main/java/com/deepdock/ems/controller/EmployeeController.java`

**Purpose**: REST API endpoints for employee operations

**Endpoints**:
```
GET    /api/employees                          - Get all employees
POST   /api/employees                          - Create employee
GET    /api/employees/{id}                     - Get employee by ID
PUT    /api/employees/{id}                     - Update employee
DELETE /api/employees/{id}                     - Delete employee
GET    /api/employees/department/{department}  - Filter by department
```

**Test with cURL**:
```bash
# Get all
curl http://localhost:8080/api/employees

# Create
curl -X POST http://localhost:8080/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","department":"IT","position":"Dev"}'
```

---

### 3. Service Layer
**File**: `backend/src/main/java/com/deepdock/ems/service/EmployeeService.java`

**Purpose**: Business logic and CRUD operations

**Methods**:
- `getAllEmployees()` - Get all employees
- `getEmployeeById(id)` - Get specific employee
- `createEmployee(dto)` - Create new employee
- `updateEmployee(id, dto)` - Update employee
- `deleteEmployee(id)` - Delete employee
- `getEmployeesByDepartment(dept)` - Filter by department

**Called by**: EmployeeController

---

### 4. Repository Layer
**File**: `backend/src/main/java/com/deepdock/ems/repository/EmployeeRepository.java`

**Purpose**: Database access using JPA

**Methods**:
- `findAll()` - Get all records
- `findById(id)` - Get by ID
- `save(entity)` - Save record
- `delete(entity)` - Delete record
- `findByEmail(email)` - Find by email
- `findByDepartment(dept)` - Filter by department

**Called by**: EmployeeService

---

### 5. Entity Class
**File**: `backend/src/main/java/com/deepdock/ems/entity/Employee.java`

**Purpose**: Database entity mapping

**Fields**:
- id (Primary Key)
- name (Required)
- email (Required, Unique)
- department (Required)
- position
- phone
- salary
- createdAt (Auto-set)
- updatedAt (Auto-set)

**Lifecycle Methods**:
- `onCreate()` - Set creation timestamp
- `onUpdate()` - Update modification timestamp

---

### 6. DTO Class
**File**: `backend/src/main/java/com/deepdock/ems/dto/EmployeeDTO.java`

**Purpose**: Data transfer between layers

**Fields**: Same as Employee entity

**Usage**: For API request/response payloads

---

### 7. Exception Handling
**File**: `backend/src/main/java/com/deepdock/ems/exception/ResourceNotFoundException.java`

**Purpose**: Custom exception for not found errors

**Usage**:
```java
throw new ResourceNotFoundException("Employee not found with id: " + id);
```

---

### 8. Global Exception Handler
**File**: `backend/src/main/java/com/deepdock/ems/exception/GlobalExceptionHandler.java`

**Purpose**: Centralized error handling

**Handles**:
- ResourceNotFoundException (404)
- General Exceptions (500)

---

### 9. Configuration Classes
**File**: `backend/src/main/java/com/deepdock/ems/config/WebConfig.java`

**Purpose**: Web configuration and CORS

**Configures**:
- CORS mappings for frontend
- Allowed origins
- Allowed methods
- Request headers

---

### 10. Utility: Mapper
**File**: `backend/src/main/java/com/deepdock/ems/util/EmployeeMapper.java`

**Purpose**: Entity-DTO conversion

**Methods**:
- `toDTO(Employee)` - Convert entity to DTO
- `toEntity(EmployeeDTO)` - Convert DTO to entity
- `updateEntityFromDTO(DTO, Entity)` - Partial update

---

### 11. Utility: Validation
**File**: `backend/src/main/java/com/deepdock/ems/util/ValidationUtil.java`

**Purpose**: Input validation

**Methods**:
- `isValidEmail(email)` - Validate email
- `isValidPhone(phone)` - Validate phone
- `isValidSalary(salary)` - Validate salary
- `isNullOrEmpty(str)` - Check empty string
- `sanitize(str)` - Trim string

---

### 12. Utility: API Response
**File**: `backend/src/main/java/com/deepdock/ems/util/ApiResponse.java`

**Purpose**: Standardized response format

**Usage**:
```java
ApiResponse.success("Message", data, 200)
ApiResponse.error("Error message", 400)
```

---

### 13. Configuration: Application Properties
**File**: `backend/src/main/resources/application.properties`

**Purpose**: Spring Boot configuration

**Configures**:
- Server port (8080)
- MySQL connection
- JPA/Hibernate settings
- Logging levels

---

### 14. Build Configuration
**File**: `backend/pom.xml`

**Purpose**: Maven dependencies and build

**Key Dependencies**:
- Spring Boot Web
- Spring Data JPA
- MySQL Connector
- Lombok
- JUnit

**Build Commands**:
```bash
mvn clean install          # Full build
mvn spring-boot:run        # Run app
mvn test                   # Run tests
mvn package                # Create JAR
```

---

### 15. Backend Tests

**Controller Test**: `backend/src/test/java/com/deepdock/ems/controller/EmployeeControllerTest.java`

**Service Test**: `backend/src/test/java/com/deepdock/ems/service/EmployeeServiceTest.java`

**Run Tests**:
```bash
cd backend
mvn test
```

---

## FRONTEND MODULES

### 1. Main Entry Point
**File**: `frontend/src/main.jsx`

**Purpose**: React application entry point

**Runs**: ReactDOM.render(App, root)

---

### 2. App Component
**File**: `frontend/src/App.jsx`

**Purpose**: Main application component

**Functions**:
- State management (employees, loading, error, success)
- Tab navigation (list vs form)
- API coordination
- Error/success handling

**State Variables**:
- `employees` - Array of employees
- `loading` - Loading state
- `error` - Error messages
- `success` - Success messages
- `activeTab` - Current tab
- `selectedEmployee` - Employee being edited

**Handlers**:
- `fetchEmployees()` - Get all employees
- `handleDeleteEmployee(id)` - Delete employee
- `handleCreateEmployee(data)` - Create employee
- `handleUpdateEmployee(id, data)` - Update employee
- `handleEditEmployee(employee)` - Edit employee
- `handleCancelEdit()` - Cancel edit

---

### 3. Employee Form Component
**File**: `frontend/src/components/EmployeeForm.jsx`

**Purpose**: Form for creating/editing employees

**Props**:
- `employee` - Employee to edit (null for create)
- `onCreate` - Create callback
- `onUpdate` - Update callback
- `onCancel` - Cancel callback

**Features**:
- Form validation
- Error messages
- Loading states
- Department dropdown

---

### 4. Employee List Component
**File**: `frontend/src/components/EmployeeList.jsx`

**Purpose**: Display employees in table

**Props**:
- `employees` - Array of employees
- `loading` - Loading state
- `onDelete` - Delete callback
- `onEdit` - Edit callback
- `onRefresh` - Refresh callback

**Features**:
- Table display
- Edit/Delete buttons
- Refresh button
- Empty state

---

### 5. API Service
**File**: `frontend/src/services/employeeService.js`

**Purpose**: Axios configuration and API calls

**Methods**:
- `getAllEmployees()` - GET /employees
- `getEmployeeById(id)` - GET /employees/{id}
- `createEmployee(data)` - POST /employees
- `updateEmployee(id, data)` - PUT /employees/{id}
- `deleteEmployee(id)` - DELETE /employees/{id}
- `getEmployeesByDepartment(dept)` - GET /employees/department/{dept}

**Usage**:
```javascript
import employeeService from './services/employeeService';

await employeeService.getAllEmployees();
```

---

### 6. Styles
**File**: `frontend/src/styles/App.css`

**Purpose**: Application styling

**Features**:
- Responsive design
- Bootstrap integration
- Animations
- Mobile support

---

### 7. Constants
**File**: `frontend/src/constants/config.js`

**Purpose**: Configuration constants

**Constants**:
- `API_CONFIG` - API base URL
- `DEPARTMENTS` - Department list
- `VALIDATION_RULES` - Form validation
- `MESSAGES` - Alert messages
- `HTTP_STATUS` - Status codes
- `ALERT_DURATION` - Alert timings

---

### 8. Custom Hooks
**File**: `frontend/src/hooks/useFormValidation.js`

**Purpose**: Form validation hook

**Methods**:
- `validateField(name, value)` - Validate single field
- `validateForm(formData)` - Validate all fields
- `clearErrors()` - Clear all errors
- `clearFieldError(name)` - Clear specific error
- `setFieldError(name, error)` - Set custom error

**Usage**:
```javascript
const { errors, validateForm } = useFormValidation();
```

---

### 9. Async Hook
**File**: `frontend/src/hooks/useAsync.js`

**Purpose**: Handle async operations

**Returns**: `{ loading, error, data, execute }`

**Usage**:
```javascript
const { loading, error, execute } = useAsync(asyncFunction);
```

---

### 10. Helper Functions
**File**: `frontend/src/utils/helpers.js`

**Purpose**: Utility functions

**Functions**:
- `formatCurrency(value)` - Format as currency
- `formatDate(dateString)` - Format date
- `formatPhoneNumber(phone)` - Format phone
- `truncate(str, length)` - Truncate string
- `capitalize(str)` - Capitalize string
- `isValidEmail(email)` - Validate email
- `debounce(func, delay)` - Debounce function
- `throttle(func, limit)` - Throttle function
- `deepClone(obj)` - Deep copy object
- `isEmpty(obj)` - Check if empty
- `generateId()` - Generate unique ID

---

### 11. Configuration Files

**package.json**: Dependencies and scripts
```bash
npm install        # Install dependencies
npm run dev        # Start dev server
npm run build      # Build for production
npm run lint       # Run linter
```

**vite.config.js**: Vite configuration
- Port: 5173
- Proxy: /api → http://localhost:8080/api
- Build optimization

**index.html**: HTML entry point

**.eslintrc.cjs**: Code quality configuration

---

## DATABASE MODULES

### 1. Database Initialization
**File**: `database/init.sql`

**Purpose**: Create database and tables

**Runs Once**: When MySQL starts

**Tables Created**:
- employees table with all fields
- Indexes on: department, email, created_at

**Sample Data**: 8 employees inserted

---

### 2. Sample Data
**File**: `database/sample-data.sql`

**Purpose**: Additional sample data

**Usage**:
```bash
mysql -u root -p employee_db < database/sample-data.sql
```

---

## CONFIGURATION FILES

### 1. Environment Variables (Development)
**File**: `.env.development`

**Purpose**: Development configuration

**Variables**:
- MySQL credentials
- Backend/Frontend ports
- API URLs
- Logging levels

---

### 2. Environment Variables (Production)
**File**: `.env.production`

**Purpose**: Production configuration

**Variables**:
- Secure credentials
- Production endpoints
- Reduced logging

---

### 3. Docker Configuration
**Files**:
- `Dockerfile.backend` - Backend container
- `Dockerfile.frontend` - Frontend container
- `docker-compose.yml` - Orchestration

**Run**:
```bash
docker-compose up -d
```

---

## SCRIPT FILES

### Setup Scripts

**Windows**: `setup.bat`
```cmd
setup.bat
```

**Linux/macOS**: `setup.sh`
```bash
chmod +x setup.sh
./setup.sh
```

---

### Run Scripts

**Backend Windows**: `run-backend.bat`
**Backend Linux/macOS**: `run-backend.sh`
**Frontend Windows**: `run-frontend.bat`
**Frontend Linux/macOS**: `run-frontend.sh`
**Docker Windows**: `run-docker.bat`
**Docker Linux/macOS**: `run-docker.sh`

---

## DOCUMENTATION FILES

### 1. README.md
Main project documentation with features and overview

### 2. QUICKSTART.md
10-minute quick start guide

### 3. RUN_INSTRUCTIONS.md
Complete running instructions for all platforms

### 4. SETUP_COMMANDS.md
Command reference guide

### 5. docs/setup.md
Detailed setup guide

### 6. docs/api.md
REST API documentation

### 7. docs/architecture.md
System architecture

### 8. PROJECT_SUMMARY.md
Project completion summary

### 9. PROJECT_STRUCTURE.md
Visual project structure

---

## HOW TO RUN EVERYTHING

### Option 1: Docker (Recommended)
```bash
docker-compose up -d
# Access: http://localhost:5173
```

### Option 2: Manual (Windows)
```cmd
# Terminal 1
setup.bat

# Terminal 2
run-backend.bat

# Terminal 3
run-frontend.bat

# Browser: http://localhost:5173
```

### Option 3: Manual (Linux/macOS)
```bash
chmod +x *.sh
./setup.sh
./run-backend.sh  # Terminal 1
./run-frontend.sh # Terminal 2
# Browser: http://localhost:5173
```

---

## TESTING MODULES

### Run All Tests
```bash
cd backend
mvn test
```

### Test Files
1. **EmployeeControllerTest.java** - API endpoint tests
2. **EmployeeServiceTest.java** - Business logic tests

---

## COMPLETE MODULE CHECKLIST

### Backend (✓ Complete)
- [x] Main application
- [x] Controller (6 endpoints)
- [x] Service (CRUD operations)
- [x] Repository (Database access)
- [x] Entity (Database model)
- [x] DTO (Data transfer)
- [x] Exception handling (Global)
- [x] Configuration (CORS, Web)
- [x] Utilities (Mapper, Validation, Response)
- [x] Tests (Controller, Service)
- [x] Application properties
- [x] POM.xml

### Frontend (✓ Complete)
- [x] Main entry point
- [x] App component (State management)
- [x] Employee Form component
- [x] Employee List component
- [x] API service (Axios)
- [x] Styles (CSS)
- [x] Constants (Config)
- [x] Hooks (Validation, Async)
- [x] Helpers (Utilities)
- [x] Package.json
- [x] Vite config
- [x] HTML entry point

### Database (✓ Complete)
- [x] Init script (Schema creation)
- [x] Sample data script

### Configuration (✓ Complete)
- [x] Environment files (Dev, Prod, Example)
- [x] Docker files (Backend, Frontend, Compose)

### Scripts (✓ Complete)
- [x] Setup scripts (Windows, Linux/macOS)
- [x] Run scripts (Backend, Frontend, Docker)

### Documentation (✓ Complete)
- [x] README
- [x] QUICKSTART
- [x] RUN_INSTRUCTIONS
- [x] SETUP_COMMANDS
- [x] docs/setup
- [x] docs/api
- [x] docs/architecture
- [x] PROJECT_SUMMARY
- [x] PROJECT_STRUCTURE

---

## QUICK ACCESS

**Get Backend Running**:
```bash
cd backend && mvn spring-boot:run
```

**Get Frontend Running**:
```bash
cd frontend && npm install && npm run dev
```

**Get Everything with Docker**:
```bash
docker-compose up -d
```

**Test Everything**:
```bash
# Backend tests
cd backend && mvn test

# Frontend lint
cd frontend && npm run lint
```

---

**Total Files**: 50+  
**Total Lines of Code**: 6000+  
**Total Documentation**: 3000+ lines  

**Everything is ready to run!** ✅
