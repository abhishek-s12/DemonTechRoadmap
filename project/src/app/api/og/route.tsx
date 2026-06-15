import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#050505',
          color: 'white',
          padding: 80,
          textAlign: 'center',
          backgroundImage: 'radial-gradient(circle at 50% -20%, #ef4444 0%, transparent 60%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px' }}>
          <div style={{
            display: 'flex',
            width: '120px',
            height: '120px',
            borderRadius: '60px',
            background: 'black',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #ef4444',
            boxShadow: '0 0 60px rgba(239, 68, 68, 0.4)'
          }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5Z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <h1 style={{ fontSize: 64, fontWeight: 900, margin: 0, letterSpacing: '-0.05em' }}>
              Demon<span style={{ color: '#ef4444' }}>Tech</span>
            </h1>
            <p style={{ fontSize: 24, margin: 0, marginTop: 4, letterSpacing: '0.2em', color: '#a1a1aa', textTransform: 'uppercase', fontWeight: 900 }}>
              Roadmap
            </p>
          </div>
        </div>
        
        <p style={{
          fontSize: 36,
          color: '#e4e4e7',
          maxWidth: '80%',
          lineHeight: 1.4,
          fontWeight: 600,
        }}>
          Community-driven roadmaps to help beginners learn technology through clear paths and project-focused growth.
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
