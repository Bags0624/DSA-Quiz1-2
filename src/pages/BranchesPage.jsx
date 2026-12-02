import { useState } from 'react';
import { storeBranches } from '../data/susiesData';
import SectionHeader from '../components/SectionHeader';

const INITIAL_FORM = {
  customerName: '',
  branchCity: storeBranches[0].city,
  orderNotes: '',
};

function BranchesPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedSummary, setSubmittedSummary] = useState(null);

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
    <section className="py-5">
      <div className="container">
        <SectionHeader
          badge="Pampanga Locations"
          title="Branches & Bilao Inquiries"
          subtitle="Visit our Pampanga branches for fresh kakanin and pasalubong, or send a pre-order inquiry below."
        />

        <div className="row g-4 mb-5">
          {storeBranches.map((branch) => (
            <div className="col-md-4" key={branch.id}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body d-flex flex-column p-4">
                  <h5 className="fw-bold text-primary mb-2">{branch.city}</h5>
                  <p className="text-secondary small mb-2">{branch.address}</p>
                  <p className="text-muted small mb-1">{branch.hours}</p>
                  <p className="text-muted small mb-3">Tel: {branch.contactNumber}</p>

                  <div className="mt-auto d-flex flex-wrap gap-1">
                    {branch.services.map((service) => (
                      <span
                        key={service}
                        className="badge bg-light text-dark border"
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
                <h4 className="fw-bold text-primary mb-2">
                  Pre-Order & Event Inquiry
                </h4>
                <p className="text-secondary small mb-4">
                  Planning a birthday, office merienda, or fiesta in Pampanga? Share your preferred branch and order details.
                </p>

                {submittedSummary && (
                  <div className="alert alert-success" role="alert">
                    <strong>Inquiry logged!</strong> Thank you,{' '}
                    {submittedSummary.customerName}. Your request for{' '}
                    <strong>{submittedSummary.branchCity}</strong> (“
                    {submittedSummary.orderNotes}”) is ready for branch confirmation.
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
                      placeholder="e.g., Maria Santos"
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
                      Kakanin / Bilao Details & Target Date
                    </label>
                    <textarea
                      className="form-control"
                      id="orderNotes"
                      name="orderNotes"
                      rows="3"
                      value={formData.orderNotes}
                      onChange={handleChange}
                      placeholder="e.g., 2 Fiesta Kakanin Bilao and 3 tubs of Tibok-Tibok for Saturday morning"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary px-4">
                    Submit Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BranchesPage;