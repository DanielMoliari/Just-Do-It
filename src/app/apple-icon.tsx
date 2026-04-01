import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
          borderRadius: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="117"
          height="117"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="8" cy="8" r="1.4" fill="white" stroke="none" />
          <circle cx="16" cy="8" r="1.4" fill="white" stroke="none" />
          <circle cx="8" cy="16" r="1.4" fill="white" stroke="none" />
          <circle cx="16" cy="16" r="1.4" fill="white" stroke="none" />
          <circle cx="12" cy="12" r="1.4" fill="white" stroke="none" />
        </svg>
      </div>
    ),
    { width: 180, height: 180 }
  )
}
