import { Card, Row, Col } from 'react-bootstrap';

/**
 * DepartmentStats Component
 * Displays statistics about employees by department
 * @param {Array} employees - List of employees
 */
function DepartmentStats({ employees }) {
  if (!employees || employees.length === 0) {
    return null;
  }

  // Calculate statistics
  const stats = employees.reduce((acc, emp) => {
    if (!acc[emp.department]) {
      acc[emp.department] = {
        count: 0,
        totalSalary: 0,
        employees: []
      };
    }
    acc[emp.department].count++;
    acc[emp.department].totalSalary += emp.salary || 0;
    acc[emp.department].employees.push(emp);
    return acc;
  }, {});

  const totalEmployees = employees.length;
  const totalSalary = employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);
  const avgSalary = totalEmployees > 0 ? totalSalary / totalEmployees : 0;

  return (
    <Card className="shadow mb-4">
      <Card.Header className="bg-info text-white">
        <h5 className="mb-0">
          <i className="bi bi-bar-chart-fill me-2"></i>
          Department Statistics
        </h5>
      </Card.Header>
      <Card.Body>
        <Row className="mb-3">
          <Col md={4}>
            <div className="stat-card text-center p-3 bg-light rounded">
              <h3 className="text-primary">{totalEmployees}</h3>
              <p className="mb-0 text-muted">Total Employees</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="stat-card text-center p-3 bg-light rounded">
              <h3 className="text-success">${avgSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
              <p className="mb-0 text-muted">Average Salary</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="stat-card text-center p-3 bg-light rounded">
              <h3 className="text-info">{Object.keys(stats).length}</h3>
              <p className="mb-0 text-muted">Departments</p>
            </div>
          </Col>
        </Row>

        <h6 className="mb-3">By Department:</h6>
        <Row>
          {Object.entries(stats).map(([dept, data]) => (
            <Col md={6} lg={4} key={dept} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <h6 className="text-primary">{dept}</h6>
                  <p className="mb-1">
                    <i className="bi bi-people-fill me-2"></i>
                    <strong>{data.count}</strong> employees
                  </p>
                  <p className="mb-0">
                    <i className="bi bi-cash me-2"></i>
                    Avg: <strong>${(data.totalSalary / data.count).toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>
  );
}

export default DepartmentStats;
