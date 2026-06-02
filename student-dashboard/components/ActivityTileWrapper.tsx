'use client'

import dynamic from 'next/dynamic'

const ActivityTile = dynamic(() => import('./ActivityTile'), {
  ssr: false,
  loading: () => (
    <div style={{
      background: 'var(--bg-card)',
      borderRadius: '20px',
      border: '1px solid var(--border)',
      padding: '1.5rem',
      height: '200px',
    }} />
  ),
})

export default function ActivityTileWrapper() {
  return <ActivityTile />
}