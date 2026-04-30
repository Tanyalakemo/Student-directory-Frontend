export const getStudents = async () => {
  const res = await fetch("http://localhost:5000/students");

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch students");
  }

  return data;
};