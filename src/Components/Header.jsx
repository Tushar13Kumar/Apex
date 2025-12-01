import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "beige" }}
    >
      <div className="container-fluid d-flex align-items-center">
        {/* Left side - Company Logo */}
        <h1 className="m-0 me-4" style={{ color: "black", fontSize: "1.5rem" }}>
          Company Logo
        </h1>

        {/* Hamburger button on right */}
        <button
          className="navbar-toggler ms-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        {/* Links collapse when hamburger clicked */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav d-flex flex-row gap-4 ms-3">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" style={{ color: "black" }}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/employee"
                style={{ color: "black" }}
              >
                Employee
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/report"
                style={{ color: "black" }}
              >
                Report
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Header;
