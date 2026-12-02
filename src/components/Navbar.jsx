function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-maroon navbar-dark sticky-top shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold text-uppercase" href="#home">
          Susie's Cuisine
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-uppercase small fw-semibold">
            <li className="nav-item">
              <a className="nav-link" href="#home">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#menu">
                Menu & Foods
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">
                About & Team
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#branches">
                Branches & Orders
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;