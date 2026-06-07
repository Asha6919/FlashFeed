import logo from "../assets/logo.png";

const Navbar = ({ setCategory }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
      <div className="container position-relative">
        {/* Left Section: Logo & Title */}
        <a
          className="navbar-brand d-flex align-items-center position-absolute start-0"
          href="#"
          style={{ left: "1rem" }}
        >
          <img
            src={logo}
            alt="FlashFeed Logo"
            width="40"
            height="40"
            className="me-2 rounded-circle"
          />
          <span className="fw-bold fs-4 text-light">FlashFeed</span>
        </a>

        {/* Navbar Toggler for Mobile */}
        <button
          className="navbar-toggler mx-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Centered Navbar Links */}
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarNav"
        >
          <ul className="navbar-nav text-center">
            {[
              "technology",
              "business",
              "health",
              "sports",
              "entertainment",
            ].map((category) => (
              <li key={category} className="nav-item mx-3">
                <div
                  className="nav-link nav-category"
                  onClick={() => setCategory(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Custom Styling */}
      <style>{`
        .nav-category {
          color: rgba(255, 255, 255, 0.8);
          cursor: pointer;
          transition: color 0.3s ease, transform 0.2s ease;
          font-weight: 500;
          font-size: 1.05rem;
        }

        .nav-category:hover {
          color: #ffffff;
          transform: scale(1.05);
        }

        .nav-category:active {
          color: #ff4757;
          transform: scale(1.1);
        }

        .navbar-nav {
          margin-left: auto;
          margin-right: auto;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;


