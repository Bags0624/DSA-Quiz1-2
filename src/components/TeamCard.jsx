function TeamCard({ member }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="card-body p-4">
        <h5 className="card-title fw-bold text-maroon mb-1">{member.name}</h5>
        <p className="text-muted small fw-semibold mb-3">{member.role}</p>
        <p className="card-text text-secondary small mb-0">{member.bio}</p>
      </div>
    </div>
  );
}

export default TeamCard;