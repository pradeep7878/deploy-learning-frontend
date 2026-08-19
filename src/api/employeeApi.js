const BASE_URL = 'https://deploy-learning-backend.onrender.com/api/employees';

export const getEmployees = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const createEmployee = async (employee) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee),
  });
  return res.json();
};
