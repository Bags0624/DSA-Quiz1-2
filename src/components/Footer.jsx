import { brandInfo } from '../data/susiesData';

function Footer() {
  return (
    <footer className="bg-maroon-dark text-light py-5 mt-auto">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-5">
            <h5 className="fw-bold text-white">{brandInfo.name}</h5>
            <p className="text-light opacity-75 mb-2">{brandInfo.tagline}</p>
            <small className="text-light opacity-75 d-block">
              {brandInfo.headquarters}
            </small>
          </div>

          <div className="col-md-3">
            <h6 className="text-uppercase fw-bold text-white mb-3">Sections</h6>
            <ul className="list-unstyled mb-0">
              <li className="mb-1">
                <a className="text-light text-decoration-none opacity-75" href="#home">
                  Home
                </a>
              </li>
              <li className="mb-1">
                <a className="text-light text-decoration-none opacity-75" href="#menu">
                  Menu & Foods
                </a>
              </li>
              <li className="mb-1">
                <a className="text-light text-decoration-none opacity-75" href="#about">
                  About & Team
                </a>
              </li>
              <li>
                <a className="text-light text-decoration-none opacity-75" href="#branches">
                  Branches & Orders
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="text-uppercase fw-bold text-white mb-3">Contact Us</h6>
            <p className="mb-1 opacity-75">Phone: {brandInfo.phone}</p>
            <p className="mb-0 opacity-75">Email: {brandInfo.email}</p>
          </div>
        </div>

        <hr className="border-light opacity-25 my-4" />
        <p className="text-center small opacity-75 mb-0">
          © {new Date().getFullYear()} {brandInfo.name}. Pampanga, Philippines.
        </p>
      </div>
    </footer>
  );
}

export default Footer;