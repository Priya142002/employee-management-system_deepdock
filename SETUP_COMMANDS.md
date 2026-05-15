# SETUP COMMANDS - Quick Reference

## Prerequisites Check

```bash
# Verify Java
java -version  # Should be 17+

# Verify Maven
mvn -version   # Should be 3.6+

# Verify Node.js
node -v        # Should be 16+
npm -v         # Should be 8+

# Verify MySQL
mysql --version # Should be 8.0+
```

## Database Setup

```bash
# Start MySQL (Windows)
net start MySQL80

# Start MySQL (macOS)
brew services start mysql

# Start MySQL (Linux)
sudo systemctl start mysql

# Login to MySQL
mysql -u root -p

# In MySQL prompt
CREATE DATABASE IF NOT EXISTS employee_db;
EXIT;
```

## Backend Setup & Run

```bash
# Navigate to backend
cd employee-management-system_deepdock/backend

# Clean build
mvn clean install

# Run development server
mvn spring-boot:run

# Alternative: Run JAR file (after build)
java -jar target/employee-management-system-1.0.0.jar

# Backend will start on: http://localhost:8080
```

## Frontend Setup & Run

```bash
# Navigate to frontend
cd ../frontend

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Frontend will start on: http://localhost:5173
```

## Testing the Application

```bash
# Test backend API
curl http://localhost:8080/api/employees

# Open in browser
# http://localhost:5173
```

## Building for Production

### Backend
```bash
cd backend
mvn clean package -DskipTests
# Output: target/employee-management-system-1.0.0.jar
```

### Frontend
```bash
cd frontend
npm run build
# Output: dist/ folder with static files
```

## GitHub Setup

```bash
# Initialize git repository (if not already done)
cd employee-management-system_deepdock
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Employee Management System"

# Add remote repository
git remote add origin https://github.com/your-username/employee-management-system_deepdock.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Running Backend Tests

```bash
cd backend
mvn test
```

## Running Frontend Linter

```bash
cd frontend
npm run lint
```

## Stopping Services

### Stop Backend
- Press `Ctrl+C` in the terminal running `mvn spring-boot:run`

### Stop Frontend
- Press `Ctrl+C` in the terminal running `npm run dev`

### Stop MySQL

```bash
# Windows
net stop MySQL80

# macOS
brew services stop mysql

# Linux
sudo systemctl stop mysql
```

## Troubleshooting

### Port 8080 in use
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8080 | xargs kill -9
```

### Port 5173 in use
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5173 | xargs kill -9
```

### Clear npm cache
```bash
cd frontend
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

### Clear Maven cache
```bash
cd backend
rm -r ~/.m2/repository
mvn clean install
```

## Development Workflow

### 1. Start all services
```bash
# Terminal 1: MySQL
mysql -u root -p

# Terminal 2: Backend
cd backend
mvn spring-boot:run

# Terminal 3: Frontend
cd frontend
npm run dev
```

### 2. Access application
```
http://localhost:5173
```

### 3. Create an employee
- Click "Add Employee"
- Fill form with sample data
- Submit and verify

### 4. Test all operations
- View: Check employee list
- Edit: Click edit and update
- Delete: Click delete and confirm
- Refresh: Click refresh button

## Environment Variables (Frontend)

To customize the API URL, create a `.env.local` file in the `frontend` folder:

```
VITE_API_URL=http://localhost:8080/api
```

Then update `frontend/src/services/employeeService.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
```

## Environment Variables (Backend)

Create `backend/src/main/resources/application-local.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=your_password
```

Then run with:
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=local"
```

## API Endpoints Quick Reference

```
GET    /api/employees                          - Get all employees
POST   /api/employees                          - Create employee
GET    /api/employees/{id}                     - Get by ID
PUT    /api/employees/{id}                     - Update employee
DELETE /api/employees/{id}                     - Delete employee
GET    /api/employees/department/{department}  - Get by department
```

## Important Files & Directories

### Backend
- `pom.xml` - Dependencies and build config
- `src/main/java/com/deepdock/ems/` - Java source code
- `src/main/resources/application.properties` - Configuration
- `target/` - Build output directory

### Frontend
- `package.json` - Dependencies
- `vite.config.js` - Vite configuration
- `src/` - React source code
- `dist/` - Build output directory

### Documentation
- `README.md` - Project overview
- `docs/setup.md` - Setup instructions
- `docs/api.md` - API documentation
- `docs/architecture.md` - Architecture details

## Deploy to Production

### Backend (using JAR)
```bash
cd backend
mvn clean package -DskipTests
java -jar target/employee-management-system-1.0.0.jar \
  --server.port=8080 \
  --spring.datasource.url=jdbc:mysql://prod-db:3306/employee_db \
  --spring.datasource.username=prod_user \
  --spring.datasource.password=prod_password
```

### Frontend (using Nginx)
```bash
cd frontend
npm run build
# Copy dist/ folder to nginx/apache document root
```

## Useful Links

- Java Downloads: https://www.oracle.com/java/technologies/downloads/
- Maven: https://maven.apache.org/
- Node.js: https://nodejs.org/
- MySQL: https://dev.mysql.com/
- Spring Boot: https://spring.io/projects/spring-boot
- React: https://react.dev/
- Vite: https://vitejs.dev/

---

**Last Updated**: May 2024
**Version**: 1.0.0
