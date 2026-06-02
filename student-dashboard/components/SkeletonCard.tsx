export default function SkeletonCard() {
  return (
    <div style={{
      background: 'var(--bg-card)',
      borderRadius: '16px',
      border: '1px solid var(--border)',
      padding: '1.5rem',
      overflow: 'hidden',
      position: 'relative',
    }}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        .skeleton-pulse {
          animation: pulse 1.8s ease-in-out infinite;
          background: var(--border-hover);
          border-radius: 6px;
        }
      `}</style>

      <div className="skeleton-pulse" style={{
        width: '44px', height: '44px',
        borderRadius: '12px', marginBottom: '1rem'
      }} />

      <div className="skeleton-pulse" style={{
        width: '75%', height: '16px',
        marginBottom: '0.5rem'
      }} />

      <div className="skeleton-pulse" style={{
        width: '45%', height: '12px',
        marginBottom: '1.5rem'
      }} />

      <div style={{
        background: 'var(--border)',
        borderRadius: '999px',
        height: '6px',
        overflow: 'hidden',
      }}>
        <div className="skeleton-pulse" style={{
          width: '60%', height: '100%',
          borderRadius: '999px',
        }} />
      </div>
    </div>
  )
}