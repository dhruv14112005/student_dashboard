'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  Settings,
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Home', id: 'dashboard' },
  { icon: BookOpen, label: 'Courses', id: 'courses' },
  { icon: Trophy, label: 'Awards', id: 'achievements' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

export default function MobileNav() {
  const [active, setActive] = useState('dashboard')

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '68px',
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      padding: '0 1rem',
      zIndex: 100,
    }}>
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = active === item.id

        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              padding: '8px 16px',
              borderRadius: '12px',
              position: 'relative',
            }}
          >
            {isActive && (
              <motion.div
                layoutId="mobileActiveBackground"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'var(--accent-glow)',
                  borderRadius: '12px',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>
              <Icon size={22} />
            </span>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: isActive ? 600 : 400,
              position: 'relative',
              zIndex: 1,
            }}>
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}