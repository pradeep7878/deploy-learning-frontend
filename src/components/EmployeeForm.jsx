import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function EmployeeForm({ onEmployeeAdded }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onEmployeeAdded({ name, age: Number(age) });
    setName('');
    setAge('');
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Form.Group className="mb-3">
        <Form.Label>Employee Name</Form.Label>
        <Form.Control
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Employee Age</Form.Label>
        <Form.Control
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
      </Form.Group>
      <Button type="submit" variant="primary">Submit</Button>
    </Form>
  );
}

export default EmployeeForm;
