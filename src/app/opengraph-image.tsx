import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: 'linear-gradient(135deg, #1F4A0A 0%, #2d6b12 55%, #1F4A0A 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Left content panel */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            flex: 1,
            padding: '72px 0 72px 80px',
          }}
        >
          {/* Logo row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 36 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 13,
                background: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z"
                  fill="white"
                />
                <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <span style={{ fontSize: 28, fontWeight: 700, color: 'white', letterSpacing: -0.5 }}>
              BiteWise
            </span>
          </div>

          {/* Headline */}
          <div
            style={{
              fontSize: 74,
              fontWeight: 900,
              color: 'white',
              lineHeight: 1.0,
              letterSpacing: -2,
              marginBottom: 22,
            }}
          >
            AI Nutrition
          </div>
          <div
            style={{
              fontSize: 74,
              fontWeight: 900,
              color: '#8FD45A',
              lineHeight: 1.0,
              letterSpacing: -2,
              marginBottom: 28,
            }}
          >
            Tracking
          </div>

          {/* Subtext */}
          <div
            style={{
              fontSize: 24,
              color: 'rgba(255,255,255,0.62)',
              lineHeight: 1.45,
              maxWidth: 520,
              marginBottom: 40,
            }}
          >
            Snap a photo of any meal — get instant AI breakdown of calories, protein, carbs & fat.
          </div>

          {/* Pill tags */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {['Keto', 'Intermittent Fasting', 'High Protein', 'Mediterranean'].map((tag) => (
              <div
                key={tag}
                style={{
                  display: 'flex',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 100,
                  padding: '7px 16px',
                  fontSize: 15,
                  color: 'rgba(255,255,255,0.78)',
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Right decorative panel */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: 340,
            height: '100%',
            paddingRight: 60,
          }}
        >
          {/* Big icon circle */}
          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: '50%',
              background: 'rgba(93,184,42,0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 160,
                height: 160,
                borderRadius: '50%',
                background: 'rgba(93,184,42,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="90" height="90" viewBox="0 0 24 24" fill="none">
                <path
                  d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z"
                  fill="white"
                />
                <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Free trial badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 28,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(143,212,90,0.4)',
              borderRadius: 100,
              padding: '10px 20px',
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#8FD45A', display: 'flex' }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#8FD45A' }}>Free 3-day trial</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
