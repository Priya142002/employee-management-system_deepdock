import { useState } from 'react';
import { Table, Button, Card, Spinner, Alert, Form, InputGroup } from 'react-bootstrap';

/**
 * EmployeeList Component
 * Displays list of employees in a table format with search and filter
 * @param {Array} employees - List of employees
 * @param {Boolean} loading - Loading state
 * @param {Function} onDelete - Callback for deleting employee
 * @param {Function} onEdit - Callback for editing employee
 * @param {Function} onRefresh - Callback for refreshing the list
 */
function EmployeeList({ employees, loading, onDelete, onEdit, onRefresh }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-2">Loading employees...</p>
      </div>
    );
  }

  // Filter employees based on search term and department
  const filteredEmployees = employees?.filter(employee => {
    const matchesSearch = searchTerm === '' || 
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = filterDepartment === '' || 
      employee.department === filterDepartment;
    
    return matchesSearch && matchesDepartment;
  }) || [];

  // Get unique departments for filter
  const departments = [...new Set(employees?.map(emp => emp.department) || [])];

  return (
    <div className="employee-list-container">
      <Card className="shadow">
        <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Employee List</h4>
          <Button 
            variant="light" 
            size="sm"
            onClick={onRefresh}
            className="btn-refresh"
          >
            <i className="bi bi-arrow-clockwise"></i> Refresh
          </Button>
        </Card.Header>
        
        {/* Search and Filter Section */}
        <Card.Body className="border-bottom">
          <div className="row g-3">
            <div className="col-md-8">
              <InputGroup>
                <InputGroup.Text>
                  <i className="bi bi-search"></i>
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search by name, email, or position..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => setSearchTerm('')}
                  >
                    <i className="bi bi-x-lg"></i>
                  </Button>
                )}
              </InputGroup>
            </div>
            <div className="col-md-4">
              <Form.Select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
              >
                <option value="">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </Form.Select>
            </div>
          </div>
        </Card.Body>

        <Card.Body className="p-0">
          {filteredEmployees.length > 0 ? (
            <div className="table-responsive">
              <Table hover className="mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Position</th>
                    <th>Phone</th>
                    <th>Salary</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map(employee => (
                    <tr key={employee.id}>
                      <td className="fw-bold">{employee.id}</td>
                      <td>{employee.name}</td>
                      <td>{employee.email}</td>
                      <td>
                        <span className="badge bg-info">
                          {employee.department}
                        </span>
                      </td>
                      <td>{employee.position}</td>
                      <td>{employee.phone || '-'}</td>
                      <td>
                        {employee.salary ? `$${employee.salary.toLocaleString()}` : '-'}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <Button
                            variant="warning"
                            size="sm"
                            onClick={() => onEdit(employee)}
                            className="me-2"
                            title="Edit"
                          >
                            <i className="bi bi-pencil"></i> Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => onDelete(employee.id)}
                            title="Delete"
                          >
                            <i className="bi bi-trash"></i> Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          ) : (
            <Alert variant="info" className="m-3 mb-0">
              {searchTerm || filterDepartment ? (
                <>
                  No employees found matching your search criteria.{' '}
                  <Button 
                    variant="link" 
                    className="p-0" 
                    onClick={() => {
                      setSearchTerm('');
                      setFilterDepartment('');
                    }}
                  >
                    Clear filters
                  </Button>
                </>
              ) : (
                <>No employees found. <a href="#add">Add the first employee</a></>
              )}
            </Alert>
          )}
        </Card.Body>
        <Card.Footer className="bg-light">
          <small className="text-muted">
            {searchTerm || filterDepartment ? (
              <>
                Showing <strong>{filteredEmployees.length}</strong> of{' '}
                <strong>{employees?.length || 0}</strong> employees
              </>
            ) : (
              <>
                Total Employees: <strong>{employees?.length || 0}</strong>
              </>
            )}
          </small>
        </Card.Footer>
      </Card>
    </div>
  );
}

export default EmployeeList;
