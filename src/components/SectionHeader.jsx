function SectionHeader({ badge, title, subtitle, centered = true }) {
  return (
    <div className={centered ? 'text-center mb-5' : 'mb-4'}>
      {badge && (
        <span className="badge bg-maroon text-white mb-2 px-3 py-2">
          {badge}
        </span>
      )}
      <h2 className="fw-bold text-maroon mb-2">{title}</h2>
      {subtitle && (
        <p className="text-muted lead fs-6 mx-auto" style={{ maxWidth: '640px' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;