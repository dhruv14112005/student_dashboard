'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  Settings,
  ChevronLeft,
  GraduationCap,
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: BookOpen, label: 'Courses', id: 'courses' },
  { icon: Trophy, label: 'Achievements', id: 'achievements' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('dashboard')

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 220 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem 0',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '0 1.2rem 2rem',
        overflow: 'hidden',
      }}>
        <GraduationCap size={28} color="var(--accent)" style={{ flexShrink: 0 }} />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              style={{
                fontWeight: 600,
                fontSize: '1rem',
                color: 'var(--text-primary)',
                whiteSpace: 'nowrap',
              }}
            >
              LearnSpace
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        padding: '0 0.75rem',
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
                alignItems: 'center',
                gap: '12px',
                padding: '0.65rem 0.75rem',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
                background: 'transparent',
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                transition: 'color 0.2s ease',
                width: '100%',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                position: 'relative',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavBackground"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'var(--accent-glow)',
                    borderRadius: '10px',
                    zIndex: 0,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              {isActive && (
                <motion.div
                  layoutId="activeNavBar"
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '20%',
                    height: '60%',
                    width: '3px',
                    background: 'var(--accent)',
                    borderRadius: '0 3px 3px 0',
                    zIndex: 1,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <span style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
                <Icon size={20} />
              </span>

              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -5 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: isActive ? 600 : 400,
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </nav>

      <motion.button
        onClick={() => setCollapsed(!collapsed)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '-12px',
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          border: '1px solid var(--border)',
          background: 'var(--bg-secondary)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
          zIndex: 10,
        }}
      >
        <motion.div
          animate={{ rotate: collapsed ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <ChevronLeft size={14} />
        </motion.div>
      </motion.button>
    </motion.aside>
  )
}