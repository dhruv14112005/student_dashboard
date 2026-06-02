'use client'

import { motion } from 'framer-motion'
import { Flame, Star } from 'lucide-react'

export default function HeroTile() {
  const streakDays = 7

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.01 }}
      style={{
        background: 'linear-gradient(135deg, #1a1535 0%, #16161f 50%, #0f1f2e 100%)',
        borderRadius: '20px',
        border: '1px solid var(--border)',
        padding: '2rem',
        gridColumn: 'span 2',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      <div style={{
        position: 'absolute',
        top: '-40px',
        right: '-40px',
        width: '200px',
        height: '200px',
        background: 'var(--accent-glow)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.85rem',
          marginBottom: '0.4rem',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}>
          Good morning
        </p>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '1.5rem',
        }}>
          Welcome back, Dhruv 👋
        </h1>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#ff6f2015',
            border: '1px solid #ff6f2030',
            borderRadius: '12px',
            padding: '0.5rem 1rem',
          }}>
            <Flame size={18} color="#ff6f20" />
            <span style={{ color: '#ff6f20', fontWeight: 600, fontSize: '0.9rem' }}>
              {streakDays} day streak
            </span>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#ffd70015',
            border: '1px solid #ffd70030',
            borderRadius: '12px',
            padding: '0.5rem 1rem',
          }}>
            <Star size={18} color="#ffd700" />
            <span style={{ color: '#ffd700', fontWeight: 600, fontSize: '0.9rem' }}>
              248 XP earned
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}