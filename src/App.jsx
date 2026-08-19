import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';
import { getEmployees, createEmployee } from './api/employeeApi';

function App() {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleEmployeeAdded = async (employee) => {
    await createEmployee(employee);
    await fetchEmployees();
  };

  return (
    <Container className="mt-5" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4">Employee Registration</h2>
      <EmployeeForm onEmployeeAdded={handleEmployeeAdded} />
      <EmployeeTable employees={employees} />
    </Container>
  );
}

export default App;
