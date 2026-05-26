import { ImageResponse } from 'next/og'

export const alt = 'Aureum luxury dining preview banner'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at top left, rgba(245, 199, 85, 0.28), transparent 34%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.08), transparent 38%), linear-gradient(135deg, #090909 0%, #111111 55%, #070707 100%)',
          color: '#fff6df',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '650px' }}>
          <div
            style={{
              width: '96px',
              height: '96px',
              borderRadius: '28px',
              border: '1px solid rgba(247, 227, 163, 0.3)',
              background: 'linear-gradient(135deg, rgba(247, 227, 163, 0.18), rgba(217, 168, 58, 0.08))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f5d98a',
              fontSize: '58px',
              lineHeight: 1,
              fontWeight: 700,
              letterSpacing: '-0.08em',
            }}
          >
            A
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', color: 'rgba(245, 217, 138, 0.72)', fontFamily: 'Arial, sans-serif', fontSize: '18px', letterSpacing: '0.34em', textTransform: 'uppercase' }}>
              <span>Aureum</span>
              <span style={{ width: '72px', height: '1px', background: 'rgba(245, 217, 138, 0.36)' }} />
            </div>
            <div style={{ fontSize: '78px', lineHeight: 0.96, fontWeight: 700, letterSpacing: '-0.05em', maxWidth: '560px' }}>
              Luxury Dining Experience
            </div>
            <div style={{ fontFamily: 'Arial, sans-serif', fontSize: '28px', lineHeight: 1.45, color: 'rgba(255, 246, 223, 0.82)', maxWidth: '590px' }}>
              Curated menus, refined ambiance, and seamless reservations for unforgettable evenings.
            </div>
          </div>
        </div>

        <div
          style={{
            width: '360px',
            alignSelf: 'stretch',
            borderRadius: '36px',
            border: '1px solid rgba(247, 227, 163, 0.2)',
            background:
              'linear-gradient(180deg, rgba(245, 199, 85, 0.16), rgba(255, 255, 255, 0.03))',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '34px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '28px',
              borderRadius: '28px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          />
          <div style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(255, 246, 223, 0.7)' }}>
            Premium Reservations
          </div>
          <div style={{ marginTop: '14px', fontSize: '34px', lineHeight: 1.05, fontWeight: 700 }}>
            A quiet, elegant evening starts here.
          </div>
        </div>
      </div>
    ),
    size,
  )
}
