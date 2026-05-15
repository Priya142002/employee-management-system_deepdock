import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';
import { useState, useEffect } from 'react';
import { Container, Nav, Navbar, Alert, Button, Dropdown } from 'react-bootstrap';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import DepartmentStats from './components/DepartmentStats';
import employeeService from './services/employeeService';
import { exportToCSV, exportToJSON, printEmployeeList } from './utils/exportUtils';

/**
 * Main App Component
 * Root component that manages application state and routing
 */
function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [activeTab, setActiveTab] = useState('list');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showStats, setShowStats] = useState(false);

  /**
   * Fetch all employees from backend
   */
  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await employeeService.getAllEmployees();
      if (response.data.success) {
        setEmployees(response.data.data || []);
      }
    } catch (err) {
      setError('Failed to fetch employees. Please ensure backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Load employees on component mount
   */
  useEffect(() => {
    fetchEmployees();
  }, []);

  /**
   * Handle employee deletion
   */
  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeService.deleteEmployee(id);
        setSuccess('Employee deleted successfully');
        fetchEmployees();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Failed to delete employee');
        console.error(err);
      }
    }
  };

  /**
   * Handle employee creation
   */
  const handleCreateEmployee = async (employeeData) => {
    try {
      await employeeService.createEmployee(employeeData);
      setSuccess('Employee created successfully');
      fetchEmployees();
      setActiveTab('list');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create employee');
      console.error(err);
    }
  };

  /**
   * Handle employee update
   */
  const handleUpdateEmployee = async (id, employeeData) => {
    try {
      await employeeService.updateEmployee(id, employeeData);
      setSuccess('Employee updated successfully');
      fetchEmployees();
      setSelectedEmployee(null);
      setActiveTab('list');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update employee');
      console.error(err);
    }
  };

  /**
   * Handle edit employee
   */
  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setActiveTab('form');
  };

  /**
   * Handle cancel edit
   */
  const handleCancelEdit = () => {
    setSelectedEmployee(null);
  };

  /**
   * Handle add new employee
   */
  const handleAddNew = () => {
    setSelectedEmployee(null);
    setActiveTab('form');
  };

  /**
   * Handle export to CSV
   */
  const handleExportCSV = () => {
    exportToCSV(employees);
  };

  /**
   * Handle export to JSON
   */
  const handleExportJSON = () => {
    exportToJSON(employees);
  };

  /**
   * Handle print
   */
  const handlePrint = () => {
    printEmployeeList(employees);
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold">
            <i className="bi bi-people"></i> Employee Management System
          </Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link 
              active={activeTab === 'list'} 
              onClick={() => {
                setActiveTab('list');
                setSelectedEmployee(null);
                setShowStats(false);
              }}
            >
              <i className="bi bi-list-ul me-1"></i>
              Employee List
            </Nav.Link>
            <Nav.Link 
              active={activeTab === 'form'} 
              onClick={handleAddNew}
            >
              <i className="bi bi-plus-circle me-1"></i>
              Add Employee
            </Nav.Link>
            <Nav.Link 
              active={showStats} 
              onClick={() => {
                setShowStats(!showStats);
                setActiveTab('list');
              }}
            >
              <i className="bi bi-bar-chart me-1"></i>
              Statistics
            </Nav.Link>
            <Dropdown align="end">
              <Dropdown.Toggle variant="outline-light" size="sm" id="export-dropdown">
                <i className="bi bi-download me-1"></i>
                Export
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={handleExportCSV}>
                  <i className="bi bi-file-earmark-spreadsheet me-2"></i>
                  Export to CSV
                </Dropdown.Item>
                <Dropdown.Item onClick={handleExportJSON}>
                  <i className="bi bi-file-earmark-code me-2"></i>
                  Export to JSON
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handlePrint}>
                  <i className="bi bi-printer me-2"></i>
                  Print List
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="main-content">
        {/* Success Alert */}
        {success && (
          <Alert 
            variant="success" 
            onClose={() => setSuccess(null)} 
            dismissible
          >
            {success}
          </Alert>
        )}

        {/* Error Alert */}
        {error && (
          <Alert 
            variant="danger" 
            onClose={() => setError(null)} 
            dismissible
          >
            {error}
          </Alert>
        )}

        {/* Content based on active tab */}
        {showStats && <DepartmentStats employees={employees} />}
        
        {activeTab === 'list' ? (
          <EmployeeList 
            employees={employees}
            loading={loading}
            onDelete={handleDeleteEmployee}
            onEdit={handleEditEmployee}
            onRefresh={fetchEmployees}
          />
        ) : (
          <EmployeeForm 
            employee={selectedEmployee}
            onCreate={handleCreateEmployee}
            onUpdate={handleUpdateEmployee}
            onCancel={handleCancelEdit}
          />
        )}
      </Container>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <p className="mb-0">
          &copy; 2024 Employee Management System | Deepdock
        </p>
      </footer>
    </div>
  );
}

export default App;
