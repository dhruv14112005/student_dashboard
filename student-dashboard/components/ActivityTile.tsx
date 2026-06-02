'use client'

import { motion } from 'framer-motion'

const getColor = (value: number) => {
  if (value === 0) return '#ffffff08'
  if (value === 1) return '#7c6fff40'
  if (value === 2) return '#7c6fff70'
  if (value === 3) return '#7c6fffaa'
  return '#7c6fff'
}

const activityData = Array.from({ length: 52 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => ({
    week,
    day,
    value: Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0,
  }))
)

export default function ActivityTile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      whileHover={{
        scale: 1.01,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      style={{
        background: 'var(--bg-card)',
        borderRadius: '20px',
        border: '1px solid var(--border)',
        padding: '1.5rem',
        gridColumn: 'span 2',
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.25rem',
      }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          Learning Activity
        </h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Last 12 months
        </span>
      </div>

      <div style={{
        display: 'flex',
        gap: '3px',
        overflowX: 'auto',
        paddingBottom: '0.5rem',
      }}>
        {activityData.map((week, weekIndex) => (
          <div key={weekIndex} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {week.map((day) => (
              <motion.div
                key={`${day.week}-${day.day}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: weekIndex * 0.01 }}
                title={`${day.value} sessions`}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '2px',
                  background: getColor(day.value),
                }}
              />
            ))}
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        marginTop: '0.75rem',
        justifyContent: 'flex-end',
      }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Less</span>
        {[0, 1, 2, 3, 4].map((v) => (
          <div key={v} style={{
            width: '10px', height: '10px',
            borderRadius: '2px',
            background: getColor(v),
          }} />
        ))}
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>More</span>
      </div>
    </motion.div>
  )
}