import { brandInfo, companyHighlights, teamMembers } from '../data/susiesData';
import SectionHeader from '../components/SectionHeader';
import TeamCard from '../components/TeamCard';

function AboutPage() {
  return (
    <section className="py-5">
      <div className="container">
        <SectionHeader
          badge={`Est. ${brandInfo.foundedYear}`}
          title={`About ${brandInfo.name}`}
          subtitle={brandInfo.tagline}
        />

        <div className="row gy-4 mb-5">
          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <h4 className="fw-bold text-primary mb-3">Our Heritage</h4>
                <p className="text-secondary mb-0">{brandInfo.aboutSummary}</p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <h4 className="fw-bold text-primary mb-3">Our Promise</h4>
                <p className="text-secondary mb-0">{brandInfo.missionText}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-5">
          {companyHighlights.map((item) => (
            <div className="col-md-4" key={item.id}>
              <div className="card h-100 border-0 bg-light">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="text-secondary small mb-0">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <SectionHeader
          badge="Leadership & Kitchen"
          title="Meet the Team"
          subtitle="Dedicated stewards keeping Kapampangan kakanin traditions alive."
        />

        <div className="row g-4">
          {teamMembers.map((member) => (
            <div className="col-md-4" key={member.id}>
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutPage;