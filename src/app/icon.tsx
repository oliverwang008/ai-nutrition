import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: 'linear-gradient(135deg, #2d6b12 0%, #5DB82A 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Leaf shape built from SVG paths */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z"
            fill="white"
          />
          <path
            d="M3.83 19.5C5.08 18.09 7.04 17 10 17"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
