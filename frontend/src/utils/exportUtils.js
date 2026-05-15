/**
 * Export Utilities
 * Functions for exporting employee data in various formats
 */

/**
 * Export employees to CSV
 * @param {Array} employees - List of employees
 * @param {String} filename - Name of the file to download
 */
export const exportToCSV = (employees, filename = 'employees.csv') => {
  if (!employees || employees.length === 0) {
    alert('No data to export');
    return;
  }

  // Define CSV headers
  const headers = ['ID', 'Name', 'Email', 'Department', 'Position', 'Phone', 'Salary'];
  
  // Convert employees to CSV rows
  const rows = employees.map(emp => [
    emp.id,
    emp.name,
    emp.email,
    emp.department,
    emp.position,
    emp.phone || '',
    emp.salary || ''
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Export employees to JSON
 * @param {Array} employees - List of employees
 * @param {String} filename - Name of the file to download
 */
export const exportToJSON = (employees, filename = 'employees.json') => {
  if (!employees || employees.length === 0) {
    alert('No data to export');
    return;
  }

  const jsonContent = JSON.stringify(employees, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Print employee list
 * @param {Array} employees - List of employees
 */
export const printEmployeeList = (employees) => {
  if (!employees || employees.length === 0) {
    alert('No data to print');
    return;
  }

  const printWindow = window.open('', '_blank');
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Employee List</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
        }
        h1 {
          color: #333;
          border-bottom: 2px solid #007bff;
          padding-bottom: 10px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        th, td {
          border: 1px solid #ddd;
          padding: 12px;
          text-align: left;
        }
        th {
          background-color: #007bff;
          color: white;
        }
        tr:nth-child(even) {
          background-color: #f2f2f2;
        }
        .footer {
          margin-top: 20px;
          text-align: center;
          color: #666;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <h1>Employee List</h1>
      <p>Generated on: ${new Date().toLocaleString()}</p>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th>Phone</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          ${employees.map(emp => `
            <tr>
              <td>${emp.id}</td>
              <td>${emp.name}</td>
              <td>${emp.email}</td>
              <td>${emp.department}</td>
              <td>${emp.position}</td>
              <td>${emp.phone || '-'}</td>
              <td>${emp.salary ? '$' + emp.salary.toLocaleString() : '-'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="footer">
        <p>Total Employees: ${employees.length}</p>
        <p>Employee Management System &copy; 2024</p>
      </div>
    </body>
    </html>
  `;
  
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  printWindow.focus();
  
  setTimeout(() => {
    printWindow.print();
  }, 250);
};
