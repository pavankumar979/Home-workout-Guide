import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
  }, []);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/">Home</Link>
      <Link to="/30-days">30 Days</Link>
      <Link to="/monthly">Monthly</Link>

      {isLoggedIn ? (
        <button onClick={logout} style={styles.button}>
          Logout
        </button>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    gap: "1rem",
    padding: "1rem",
    background: "#1d2671",
    color: "white"
  },
  button: {
    marginLeft: "auto",
    padding: "6px 12px",
    cursor: "pointer"
  }
};
