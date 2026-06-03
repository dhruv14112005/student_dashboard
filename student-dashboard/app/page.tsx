import { Suspense } from 'react'
import CourseGrid from '@/components/CourseGrid'
import SkeletonGrid from '@/components/SkeletonGrid'
import HeroTile from '@/components/HeroTile'
import ActivityTileWrapper from '@/components/ActivityTileWrapper'

export const dynamic = 'force-dynamic'

export default function Home() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1400px' }}>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1.25rem',
      }}>

        <HeroTile />

        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '16px',
          border: '1px solid var(--border)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            Courses Active
          </p>
          <p style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent)' }}>4</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.25rem' }}>
            +1 this week
          </p>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          borderRadius: '16px',
          border: '1px solid var(--border)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            Avg Progress
          </p>
          <p style={{ fontSize: '2.5rem', fontWeight: 700, color: '#43e8d8' }}>60%</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.25rem' }}>
            Across all courses
          </p>
        </div>

        <div style={{ gridColumn: 'span 4', marginTop: '0.5rem' }}>
          <h2 style={{
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '1rem',
          }}>
            Active Courses
          </h2>
          <Suspense fallback={<SkeletonGrid />}>
            <CourseGrid />
          </Suspense>
        </div>

        <div style={{ gridColumn: 'span 4', marginTop: '0.5rem' }}>
  <ActivityTileWrapper />
</div>

      </div>
    </div>
  )
}