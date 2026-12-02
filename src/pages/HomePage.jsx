import { Link } from 'react-router-dom';
import {
  brandInfo,
  companyHighlights,
  menuItems,
  teamMembers,
} from '../data/susiesData';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';
import TeamCard from '../components/TeamCard';

function HomePage() {
  const featuredItems = menuItems.filter((item) => item.isBestseller);

  return (
    <div>
      <section className="bg-light border-bottom py-5">
        <div className="container py-4">
          <div className="row align-items-center gy-4">
            <div className="col-lg-8">
              <span className="badge bg-primary mb-3 px-3 py-2">
                Pampanga Culinary Heritage • Est. {brandInfo.foundedYear}
              </span>
              <h1 className="display-5 fw-bold text-dark mb-3">
                {brandInfo.tagline}
              </h1>
              <p className="lead text-secondary mb-4">
                {brandInfo.aboutSummary}
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link className="btn btn-primary btn-lg" to="/menu">
                  Explore Kakanin & Menu
                </Link>
                <Link className="btn btn-outline-secondary btn-lg" to="/branches">
                  Find Pampanga Branches
                </Link>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm bg-white">
                <div className="card-body p-4">
                  <h5 className="fw-bold text-primary mb-2">What We Do</h5>
                  <p className="text-secondary small mb-3">
                    {brandInfo.missionText}
                  </p>
                  <ul className="list-unstyled small text-secondary mb-0">
                    <li className="mb-1">• Daily steamed kakanin & latik treats</li>
                    <li className="mb-1">• Fiesta bilao platters & pancit trays</li>
                    <li>• Pasalubong boxes across Pampanga</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <SectionHeader
            badge="Who We Are"
            title="Rooted in Pampanga Traditions"
            subtitle="From everyday merienda to grand town fiestas, we keep classic Kapampangan flavors authentic and accessible."
          />

          <div className="row g-4">
            {companyHighlights.map((highlight) => (
              <div className="col-md-4" key={highlight.id}>
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <span className="badge bg-primary mb-3">{highlight.badge}</span>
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

      <section className="py-5 bg-light border-top border-bottom">
        <div className="container">
          <SectionHeader
            badge="Signature Favorites"
            title="Customer Bestsellers"
            subtitle="Steamed fresh every morning using traditional recipes and rich coconut cream."
          />

          <div className="row g-4">
            {featuredItems.map((item) => (
              <div className="col-sm-6 col-lg-3" key={item.id}>
                <ProductCard item={item} />
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link className="btn btn-outline-primary" to="/menu">
              View Full Kakanin & Bilao Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <SectionHeader
            badge="Our Team"
            title="Hands Behind the Craft"
            subtitle="Led by family tradition and dedicated Pampanga kitchen and branch teams."
          />

          <div className="row g-4">
            {teamMembers.map((member) => (
              <div className="col-md-4" key={member.id}>
                <TeamCard member={member} />
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link className="btn btn-link text-decoration-none fw-semibold" to="/about">
              Read Our Full Story →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;