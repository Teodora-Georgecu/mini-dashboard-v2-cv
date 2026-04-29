
import Notifications from "./Notifications.jsx";

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav
      className={`navbar px-4 shadow-sm d-flex justify-content-between align-items-center ${
        darkMode ? "bg-dark text-white" : "bg-white text-dark"
      }`}
    >
      <span className="fw-semibold fs-5">Sales Dashboard</span>

      <div className="d-flex align-items-center gap-3">
        {/* Toggle Dark Mode */}
        <button
          className={`btn btn-sm ${darkMode ? "btn-light" : "btn-dark"}`}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

  
        <Notifications darkMode={darkMode} />

       
        <span className={`avatar-name text-${darkMode ? "light" : "muted"}`}>Teo</span>
        <div
          className={`avatar d-flex justify-content-center align-items-center ${
            darkMode ? "bg-light text-dark" : "bg-primary text-white"
          }`}
          style={{ width: "35px", height: "35px", borderRadius: "50%" }}
        >
          T
        </div>
      </div>
    </nav>
  );
}