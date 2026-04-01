import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ size: string }> }
) {
  const { size: sizeStr } = await params
  const size = parseInt(sizeStr) || 192
  const dotRadius = size * 0.058

  return new ImageResponse(
    (
      <div
        style={{
          width: size,
          height: size,
          background: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
          borderRadius: size * 0.2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width={size * 0.65}
          height={size * 0.65}
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="8" cy="8" r={dotRadius * (24 / size)} fill="white" stroke="none" />
          <circle cx="16" cy="8" r={dotRadius * (24 / size)} fill="white" stroke="none" />
          <circle cx="8" cy="16" r={dotRadius * (24 / size)} fill="white" stroke="none" />
          <circle cx="16" cy="16" r={dotRadius * (24 / size)} fill="white" stroke="none" />
          <circle cx="12" cy="12" r={dotRadius * (24 / size)} fill="white" stroke="none" />
        </svg>
      </div>
    ),
    { width: size, height: size }
  )
}
