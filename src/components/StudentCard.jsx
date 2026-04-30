import { Link } from "react-router-dom";

function StudentCard({ student }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      margin: "10px",
      padding: "10px",
      borderRadius: "8px"
    }}>
      <h3>{student.name}</h3>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>

      {/* Link to details page */}
      <Link to={`/details/${student.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default StudentCard;