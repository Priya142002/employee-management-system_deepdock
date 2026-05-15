## Complete Run Instructions

### Prerequisites
- Java 17+
- Maven 3.6+
- Node.js 16+
- MySQL 8.0+

---

## Quick Start (Windows)

### 1. Open Command Prompt and run setup:
```cmd
setup.bat
```

### 2. Start MySQL:
```cmd
net start MySQL80
```

### 3. Create Database:
```cmd
mysql -u root -p < database\init.sql
```

### 4. Start Backend (new Command Prompt):
```cmd
run-backend.bat
```

### 5. Start Frontend (new Command Prompt):
```cmd
run-frontend.bat
```

### 6. Open Browser:
```
http://localhost:5173
```

---

## Quick Start (Linux/macOS)

### 1. Make scripts executable:
```bash
chmod +x setup.sh run-backend.sh run-frontend.sh run-docker.sh
```

### 2. Run setup:
```bash
./setup.sh
```

### 3. Start MySQL:
```bash
# macOS with Homebrew
brew services start mysql

# Linux
sudo systemctl start mysql
```

### 4. Create Database:
```bash
mysql -u root -p < database/init.sql
```

### 5. Start Backend (Terminal 1):
```bash
./run-backend.sh
```

### 6. Start Frontend (Terminal 2):
```bash
./run-frontend.sh
```

### 7. Open Browser:
```
http://localhost:5173
```

---

## Docker Setup (All Platforms)

### 1. Ensure Docker is installed and running

### 2. Run Docker Compose:

**Windows:**
```cmd
run-docker.bat
```

**Linux/macOS:**
```bash
chmod +x run-docker.sh
./run-docker.sh
```

Or directly:
```bash
docker-compose up -d
```

### 3. Access Application:
```
Frontend: http://localhost:5173
Backend: http://localhost:8080
MySQL: localhost:3306
```

### 4. View Logs:
```bash
docker-compose logs -f
```

### 5. Stop Services:
```bash
docker-compose down
```

---

## Manual Setup

### Database Setup

```bash
# Start MySQL
mysql -u root -p

# In MySQL prompt:
CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

# Run init script
source database/init.sql;

# Verify
SHOW TABLES;
SELECT * FROM employees;
EXIT;
```

### Backend Setup

```bash
# Navigate to backend
cd backend

# Build
mvn clean install

# Run
mvn spring-boot:run

# Expected output:
# Started EmployeeManagementApplication in X.XXX seconds
# Server running on http://localhost:8080
```

### Frontend Setup

```bash
# Navigate to frontend (new terminal)
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev

# Expected output:
# VITE v4.5.0 ready in XXX ms
# Local: http://localhost:5173/
```

---

## Testing the Application

### 1. Access Frontend
```
http://localhost:5173
```

### 2. Create Employee
- Click "Add Employee" tab
- Fill in the form
- Click "Create Employee"

### 3. View Employees
- Click "Employee List" tab

### 4. Edit Employee
- Click "Edit" button
- Modify details
- Click "Update Employee"

### 5. Delete Employee
- Click "Delete" button
- Confirm deletion

### 6. Test API with cURL

```bash
# Get all employees
curl http://localhost:8080/api/employees

# Create employee
curl -X POST http://localhost:8080/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","department":"IT","position":"Developer"}'

# Get by ID
curl http://localhost:8080/api/employees/1

# Update
curl -X PUT http://localhost:8080/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{"position":"Senior Developer"}'

# Delete
curl -X DELETE http://localhost:8080/api/employees/1
```

---

## Build for Production

### Backend

```bash
cd backend
mvn clean package -DskipTests

# Output: target/employee-management-system-1.0.0.jar

# Run
java -jar target/employee-management-system-1.0.0.jar
```

### Frontend

```bash
cd frontend
npm run build

# Output: dist/ folder

# Preview
npm run preview
```

---

## Troubleshooting

### Port Already in Use

**Port 8080 (Backend):**

Windows:
```cmd
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

Linux/macOS:
```bash
lsof -ti:8080 | xargs kill -9
```

**Port 5173 (Frontend):**

Windows:
```cmd
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

Linux/macOS:
```bash
lsof -ti:5173 | xargs kill -9
```

### MySQL Connection Failed

1. Verify MySQL is running
2. Check credentials in `backend/src/main/resources/application.properties`
3. Verify database exists: `mysql -u root -e "SHOW DATABASES;"`

### Backend Build Failed

```bash
# Clear Maven cache
rm -rf ~/.m2/repository

# Rebuild
mvn clean install -U
```

### Frontend Dependencies Issue

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Backend Won't Connect to Database

Check `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=<your_password>
```

---

## Environment Variables

### Development (.env.development)

```
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_DATABASE=employee_db
BACKEND_PORT=8080
FRONTEND_PORT=5173
VITE_API_URL=http://localhost:8080/api
```

### Production (.env.production)

```
MYSQL_HOST=prod-server
MYSQL_PORT=3306
MYSQL_DATABASE=employee_db
BACKEND_PORT=8080
FRONTEND_PORT=80
VITE_API_URL=https://api.yourdomain.com
```

---

## Additional Scripts

### Run All Tests

**Backend:**
```bash
cd backend
mvn test
```

**Frontend:**
```bash
cd frontend
npm run lint
```

### Build Docker Image

```bash
# Backend
docker build -f Dockerfile.backend -t ems-backend .

# Frontend
docker build -f Dockerfile.frontend -t ems-frontend .
```

---

## Performance Tips

1. **Backend**: Use connection pooling (automatic with Spring Boot)
2. **Frontend**: Enable production build for optimization
3. **Database**: Create indexes on frequently queried columns
4. **API**: Implement caching for read operations

---

## Security Notes

For production:
1. Use HTTPS/TLS
2. Implement authentication
3. Validate all inputs
4. Use strong database passwords
5. Enable CORS only for trusted origins
6. Implement rate limiting

---

## Support & Documentation

- [README.md](README.md) - Project overview
- [docs/setup.md](docs/setup.md) - Detailed setup
- [docs/api.md](docs/api.md) - API reference
- [docs/architecture.md](docs/architecture.md) - System design
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide

---

**Version**: 1.0.0  
**Last Updated**: May 2024
