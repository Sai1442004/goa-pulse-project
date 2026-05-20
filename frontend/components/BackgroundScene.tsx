export default function BackgroundScene() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Ocean glow — top left */}
      <div
        className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Sand glow — bottom right */}
      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(217,160,78,0.5) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Palm green — center right */}
      <div
        className="absolute top-1/2 -right-20 w-[400px] h-[400px] rounded-full opacity-8"
        style={{
          background: 'radial-gradient(circle, rgba(74,222,128,0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 dot-grid opacity-30"
      />

      {/* Horizontal divider glow lines */}
      <div
        className="absolute top-[72px] left-0 right-0 h-px opacity-50"
        style={{ background: 'linear-gradient(to right, transparent, rgba(55,190,246,0.3), transparent)' }}
      />
    </div>
  );
}
