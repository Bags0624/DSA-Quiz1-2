import { useState } from 'react';
import {
  brandInfo,
  companyHighlights,
  menuItems,
  teamMembers,
  storeBranches,
} from './data/susiesData';
import Navbar from './components/Navbar';
import SectionHeader from './components/SectionHeader';
import ProductCard from './components/ProductCard';
import TeamCard from './components/TeamCard';
import Footer from './components/Footer';

const CATEGORIES = [
  'All',
  'Kakanin',
  'Pancit & Savories',
  'Fiesta Bilao',
  'Pasalubong',
];

const INITIAL_FORM = {
  customerName: '',
  branchCity: storeBranches[0].city,
  orderNotes: '',
};

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.customerName.trim() || !formData.orderNotes.trim()) {
      return;
    }
    setSubmittedSummary({ ...formData });
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1">
        {/* Home / Hero Section */}
        <section id="home" className="bg-maroon-soft border-bottom py-5">
          <div className="container py-4">
            <div className="row align-items-center gy-4">
              <div className="col-lg-8">
                <span className="badge bg-maroon text-white mb-3 px-3 py-2">
                  Pampanga Heritage • Est. {brandInfo.foundedYear}
                </span>
                <h1 className="display-5 fw-bold text-maroon-dark mb-3">
                  {brandInfo.tagline}
                </h1>
                <p className="lead text-secondary mb-4">
                  {brandInfo.aboutSummary}
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <a className="btn btn-maroon btn-lg" href="#menu">
                    View Foods & Menu
                  </a>
                  <a className="btn btn-outline-maroon btn-lg" href="#branches">
                    Branches & Inquiries
                  </a>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="card border-0 shadow-sm bg-white">
                  <div className="card-body p-4">
                    <h5 className="fw-bold text-maroon mb-2">What We Offer</h5>
                    <p className="text-secondary small mb-3">
                      {brandInfo.missionText}
                    </p>
                    <ul className="list-unstyled small text-secondary mb-0">
                      <li className="mb-1">• Freshly steamed kakanin & latik</li>
                      <li className="mb-1">• Pancit & fiesta bilao platters</li>
                      <li>• Pampanga pasalubong boxes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4 mt-4">
              {companyHighlights.map((highlight) => (
                <div className="col-md-4" key={highlight.id}>
                  <div className="card h-100 border-0 shadow-sm bg-white">
                    <div className="card-body p-4">
                      <span className="badge bg-maroon text-white mb-2">
                        {highlight.badge}
                      </span>
                      <h5 className="card-title fw-bold mb-2">{highlight.title}</h5>
                      <p className="card-text text-secondary small mb-0">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Menu & Food Photos Section */}
        <section id="menu" className="py-5 bg-white">
          <div className="container">
            <SectionHeader
              badge="Signature Foods"
              title="Kakanin, Bilao & Pasalubong Menu"
              subtitle="Browse our specialties and filter by category. Drop your own food photos into src/assets/ to display them on each card."
            />

            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    type="button"
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={
                      isActive
                        ? 'btn btn-maroon btn-sm px-3'
                        : 'btn btn-outline-maroon btn-sm px-3'
                    }
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="row g-4">
              {filteredItems.map((item) => (
                <div className="col-sm-6 col-lg-4" key={item.id}>
                  <ProductCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Team Section */}
        <section id="about" className="py-5 bg-maroon-soft border-top border-bottom">
          <div className="container">
            <SectionHeader
              badge={`Est. ${brandInfo.foundedYear}`}
              title={`About ${brandInfo.name}`}
              subtitle={brandInfo.tagline}
            />

            <div className="row gy-4 mb-5">
              <div className="col-lg-6">
                <div className="card h-100 border-0 shadow-sm bg-white">
                  <div className="card-body p-4">
                    <h4 className="fw-bold text-maroon mb-3">Our Background</h4>
                    <p className="text-secondary mb-0">{brandInfo.aboutSummary}</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="card h-100 border-0 shadow-sm bg-white">
                  <div className="card-body p-4">
                    <h4 className="fw-bold text-maroon mb-3">Our Commitment</h4>
                    <p className="text-secondary mb-0">{brandInfo.missionText}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4">
              {teamMembers.map((member) => (
                <div className="col-md-4" key={member.id}>
                  <TeamCard member={member} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Branches & Inquiry Section */}
        <section id="branches" className="py-5 bg-white">
          <div className="container">
            <SectionHeader
              badge="Pampanga Locations"
              title="Branches & Bilao Inquiries"
              subtitle="Check branch details across Pampanga or submit a sample pre-order inquiry below."
            />

            <div className="row g-4 mb-5">
              {storeBranches.map((branch) => (
                <div className="col-md-4" key={branch.id}>
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body d-flex flex-column p-4">
                      <h5 className="fw-bold text-maroon mb-2">{branch.city}</h5>
                      <p className="text-secondary small mb-2">{branch.address}</p>
                      <p className="text-muted small mb-1">{branch.hours}</p>
                      <p className="text-muted small mb-3">Tel: {branch.contactNumber}</p>

                      <div className="mt-auto d-flex flex-wrap gap-1">
                        {branch.services.map((service) => (
                          <span
                            key={service}
                            className="badge bg-maroon-soft text-maroon border border-maroon"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="row justify-content-center">
              <div className="col-lg-7">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4 p-md-5">
                    <h4 className="fw-bold text-maroon mb-2">
                      Sample Pre-Order & Event Inquiry
                    </h4>
                    <p className="text-secondary small mb-4">
                      Fill out a test inquiry below to preview confirmation feedback on the page.
                    </p>

                    {submittedSummary && (
                      <div className="alert alert-success" role="alert">
                        <strong>Inquiry logged!</strong> Thank you,{' '}
                        {submittedSummary.customerName}. Your note for{' '}
                        <strong>{submittedSummary.branchCity}</strong> (“
                        {submittedSummary.orderNotes}”) was recorded.
                      </div>
                    )}

                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="customerName" className="form-label">
                          Your Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="customerName"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleChange}
                          placeholder="e.g., Sample Customer"
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="branchCity" className="form-label">
                          Preferred Branch
                        </label>
                        <select
                          className="form-select"
                          id="branchCity"
                          name="branchCity"
                          value={formData.branchCity}
                          onChange={handleChange}
                        >
                          {storeBranches.map((branch) => (
                            <option key={branch.id} value={branch.city}>
                              {branch.city}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mb-4">
                        <label htmlFor="orderNotes" className="form-label">
                          Order Notes & Target Date
                        </label>
                        <textarea
                          className="form-control"
                          id="orderNotes"
                          name="orderNotes"
                          rows="3"
                          value={formData.orderNotes}
                          onChange={handleChange}
                          placeholder="e.g., 1 Fiesta Kakanin Bilao for weekend gathering"
                          required
                        ></textarea>
                      </div>

                      <button type="submit" className="btn btn-maroon px-4">
                        Submit Inquiry
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;