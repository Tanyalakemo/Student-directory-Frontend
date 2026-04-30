import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={styles.sidebar}>
      <h3 style={{ marginBottom: "20px" }}>
        Hi! Welcome to the Student Directory.
      </h3>

      <Link to="/" style={styles.box}>Home</Link>
      <Link to="/search" style={styles.box}>Search Student</Link>
      <Link to="/list" style={styles.box}> View  List</Link>
      <Link to="/add" style={styles.box}>Add Student</Link>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    background: "black",     
    color: "white",
    padding: "20px",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  box: {
    background: "white",     
    color: "black",          
    textDecoration: "none",
    padding: "12px",
    borderRadius: "8px",
    textAlign: "center",
    fontWeight: "bold",
    border: "1px solid black",
  },
};

export default Navbar;