# Setup Guide

## Complete Setup Instructions for Employee Management System

This guide will walk you through the complete setup process for the Employee Management System.

## Prerequisites Verification

### 1. Check Java Installation

```bash
java -version
```

Expected output: `Java 17` or higher

If not installed, download from: https://www.oracle.com/java/technologies/downloads/

### 2. Check Maven Installation

```bash
mvn -version
```

Expected output: `Maven 3.6+`

If not installed:
- Download from: https://maven.apache.org/download.cgi
- Add Maven bin folder to PATH

### 3. Check Node.js Installation

```bash
node -v
npm -v
```

Expected: Node 16+ and npm 8+

If not installed, download from: https://nodejs.org/

### 4. Check MySQL Installation

```bash
mysql --version
```

If not installed, download from: https://dev.mysql.com/downloads/mysql/

## Step-by-Step Setup

### Phase 1: Database Setup

#### 1.1 Start MySQL Server

**Windows (Command Prompt)**:
```cmd
cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
mysqld
```

Or use MySQL services from Services app.

**macOS** (if installed via Homebrew):
```bash
brew services start mysql
```

**Linux**:
```bash
sudo systemctl start mysql
```

#### 1.2 Login to MySQL

```bash
mysql -u root -p
```

Enter password (default is empty for fresh installation).

#### 1.3 Create Database

```sql
CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;
```

#### 1.4 Verify Database Creation

```sql
SHOW DATABASES;
```

You should see `employee_db` in the list.

#### 1.5 Exit MySQL

```sql
EXIT;
```

### Phase 2: Backend Setup

#### 2.1 Navigate to Backend Directory

```bash
cd employee-management-system_deepdock/backend
```

#### 2.2 Update Database Configuration

Edit `src/main/resources/application.properties`:

```properties
# Database URL (modify if MySQL is on different port/host)
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true

# MySQL username (default: root)
spring.datasource.username=root

# MySQL password (modify if you set a password)
spring.datasource.password=
```

#### 2.3 Build Backend

```bash
mvn clean install
```

This will:
- Download all dependencies
- Compile the code
- Run tests
- Package the application

**Expected time**: 3-5 minutes (first time)

#### 2.4 Verify Build

Look for `BUILD SUCCESS` message. JAR file will be created at:
```
target/employee-management-system-1.0.0.jar
```

#### 2.5 Start Backend Server

Option A: Using Maven
```bash
mvn spring-boot:run
```

Option B: Using JAR file
```bash
java -jar target/employee-management-system-1.0.0.jar
```

**Expected output**:
```
Started EmployeeManagementApplication in X.XXX seconds
```

**Backend is running at**: `http://localhost:8080`

#### 2.6 Verify Backend

Open in browser or use curl:
```bash
curl http://localhost:8080/api/employees
```

Expected response:
```json
{
  "success": true,
  "message": "Employees retrieved successfully",
  "data": []
}
```

### Phase 3: Frontend Setup

#### 3.1 Navigate to Frontend Directory

```bash
cd ../frontend
```

#### 3.2 Install Dependencies

```bash
npm install
```

**Expected time**: 2-3 minutes (first time)

**Expected output**: All packages installed successfully

#### 3.3 Verify Installation

Check if `node_modules` folder was created:
```bash
dir node_modules
```

#### 3.4 Start Development Server

```bash
npm run dev
```

**Expected output**:
```
VITE v4.5.0  ready in XXX ms
Local:   http://localhost:5173/
```

### Phase 4: Access the Application

#### 4.1 Open Application

Open browser and navigate to:
```
http://localhost:5173
```

You should see:
- Navigation bar with "Employee Management System"
- "Employee List" and "Add Employee" tabs
- Empty employee list (no employees yet)

#### 4.2 Test Create Employee

1. Click "Add Employee" tab
2. Fill in the form:
   - Name: John Doe
   - Email: john@example.com
   - Department: IT
   - Position: Senior Developer
   - Phone: 1234567890
   - Salary: 95000
3. Click "Create Employee"
4. Verify success message
5. Check Employee List to see the new employee

#### 4.3 Test Other Operations

- **Edit**: Click Edit button, modify, and save
- **Delete**: Click Delete button and confirm
- **View**: Check employee details in the list
- **Refresh**: Click Refresh button to reload

## Troubleshooting

### Backend Issues

#### Port 8080 Already in Use

**Windows**:
```cmd
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

**macOS/Linux**:
```bash
lsof -ti:8080 | xargs kill -9
```

#### MySQL Connection Failed

1. Verify MySQL is running
2. Check credentials in `application.properties`
3. Verify database exists:
   ```bash
   mysql -u root -e "SHOW DATABASES;"
   ```

#### Build Failed

Try clean install:
```bash
mvn clean install -U
```

### Frontend Issues

#### Port 5173 Already in Use

**Windows**:
```cmd
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**macOS/Linux**:
```bash
lsof -ti:5173 | xargs kill -9
```

#### Module Not Found Error

Clear node_modules and reinstall:
```bash
rm -r node_modules package-lock.json
npm install
```

#### API Connection Failed

1. Verify backend is running on `http://localhost:8080`
2. Check browser console for errors (F12)
3. Verify CORS is configured correctly
4. Check `employeeService.js` for correct API_BASE_URL

### Database Issues

#### Table Not Created

The table is created automatically on first startup. If not:
1. Restart backend
2. Check MySQL for errors
3. Manually create table:
   ```sql
   CREATE TABLE employees (
     id BIGINT PRIMARY KEY AUTO_INCREMENT,
     name VARCHAR(255) NOT NULL,
     email VARCHAR(255) NOT NULL UNIQUE,
     department VARCHAR(255) NOT NULL,
     position VARCHAR(255),
     phone VARCHAR(20),
     salary DECIMAL(10, 2),
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   );
   ```

## Development Workflow

### Hot Reload

Both frontend and backend support hot reload:

**Frontend**: Changes are reflected automatically in browser
**Backend**: Restart required for Java changes (use `mvn spring-boot:run` with devtools)

### Debug Mode

**Frontend**:
- Open DevTools (F12)
- Use Network tab to see API calls
- Use Console tab for JavaScript errors

**Backend**:
- Check console output for Spring Boot logs
- Add logging to understand request flow
- Use debugger in IDE

## Building for Production

### Backend Production Build

```bash
cd backend
mvn clean package -DskipTests
```

JAR file: `target/employee-management-system-1.0.0.jar`

Run in production:
```bash
java -jar target/employee-management-system-1.0.0.jar
```

### Frontend Production Build

```bash
cd frontend
npm run build
```

Output folder: `dist/`

To preview:
```bash
npm run preview
```

## Performance Optimization

### Backend
- Database indexing on frequently queried fields
- Connection pooling configuration
- Query optimization

### Frontend
- Code splitting with Vite
- Image optimization
- Minification (automatic with build)

## Security Configuration

For production deployment:

1. **Backend**:
   - Update CORS origins
   - Enable HTTPS
   - Set strong MySQL password
   - Implement authentication/authorization

2. **Frontend**:
   - Use environment variables for API URL
   - Implement HTTPS
   - Add authentication tokens

## Next Steps

After successful setup:

1. Read [API Documentation](api.md)
2. Review [Architecture Documentation](architecture.md)
3. Explore the codebase
4. Implement additional features
5. Deploy to production

---

**Last Updated**: May 2024  
**Version**: 1.0.0
