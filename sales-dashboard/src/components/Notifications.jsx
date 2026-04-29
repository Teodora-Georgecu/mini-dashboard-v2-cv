import { useState, useEffect, useRef } from "react";
import { FaBell } from "react-icons/fa";

export default function Notifications({ darkMode }) {
  const [notifications, setNotifications] = useState([
    { id: 1, text: "New order #1234", read: false },
    { id: 2, text: "User John Doe signed up", read: false },
    { id: 3, text: "Server CPU usage high", read: false },
  ]);

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  
  useEffect(() => {
    const interval = setInterval(() => {
      const newId = notifications.length + 1;
      setNotifications((prev) => [
        { id: newId, text: `New random event #${newId}`, read: false },
        ...prev,
      ]);
    }, 10000);

    return () => clearInterval(interval);
  }, [notifications]);

 
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="position-relative" ref={dropdownRef} style={{ zIndex: 1050 }}>
      <button
        className="btn btn-light position-relative"
        onClick={() => {
          setOpen(!open);
          markAllRead();
        }}
      >
        <FaBell size={20} />
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <ul
          className="dropdown-menu dropdown-menu-end p-2 show"
          style={{
            minWidth: "250px",
            display: "block",
            top: "100%",
            left: "auto",
            right: 0,
            maxHeight: "300px",
            overflowY: "auto",
            backgroundColor: darkMode ? "#bdbdbd" : "#fff",
            color: darkMode ? "#eee" : "#000",
            border: "1px solid #333",
          }}
        >
          {notifications.length === 0 && (
            <li className="text-muted">No notifications</li>
          )}
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`dropdown-item ${n.read ? "text-muted" : "fw-bold"}`}
              style={{ color: darkMode ? "#eee" : undefined }}
            >
              {n.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}