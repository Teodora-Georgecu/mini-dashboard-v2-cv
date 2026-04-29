import { useState } from "react";
import { FaChartLine, FaUsers, FaShoppingCart, FaBars } from "react-icons/fa";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`bg-dark text-white vh-100 p-3 sidebar ${collapsed ? "collapsed" : ""}`}>
     
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => setCollapsed(!collapsed)}
        >
          <FaBars />
        </button>
      </div>

      <h4 className={`text-center mb-4 ${collapsed ? "d-none" : ""}`}>Dashboard</h4>

      <ul className="nav flex-column">
        <li className="nav-item mb-3">
          <FaChartLine className="me-2" />
          {!collapsed && "Dashboard"}
        </li>
        <li className="nav-item mb-3">
          <FaShoppingCart className="me-2" />
          {!collapsed && "Sales"}
        </li>
        <li className="nav-item mb-3">
          <FaUsers className="me-2" />
          {!collapsed && "Users"}
        </li>
      </ul>
    </div>
  );
}