import { useState } from "react";
function Navbar() {
  const [active, setActive] = useState("Home");
  const menuItem = [
    "Home",
    "About",
    "Room",
    "Service",
    "Gallery",
    "Blog",
    "Contact",
  ];
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container-fluid">
          <a href="#" className="navbar-brand">
            <img
              src="/logo.jpg"
              className="logo-img"
              alt="Logo"
              width={150}
              height={80}
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center text-center">
              {menuItem.map((item) => (
                <li className="nav-item" key={item}>
                  <a
                    href="#"
                    className={`nav-link ${
                      active === item ? "active fw-bold text-dark" : ""
                    }`}
                    onClick={() => setActive(item)}
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
                <button className="btn btn-color">Book Now</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
export default Navbar;
