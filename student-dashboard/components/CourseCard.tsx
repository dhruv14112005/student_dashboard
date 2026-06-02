'use client'

import { motion } from 'framer-motion'
import { Course } from '@/lib/types'
import {
  Code,
  Layout,
  FileCode,
  Database,
  BookOpen,
  Cpu,
  Globe,
  Layers,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Code,
  Layout,
  FileCode,
  Database,
  BookOpen,
  Cpu,
  Globe,
  Layers,
}

const cardGradients = [
  'linear-gradient(135deg, #1a1035 0%, #16161f 100%)',
  'linear-gradient(135deg, #0f1f2e 0%, #16161f 100%)',
  'linear-gradient(135deg, #1a2035 0%, #16161f 100%)',
  'linear-gradient(135deg, #1f1a35 0%, #16161f 100%)',
]

const accentColors = ['#7c6fff', '#43e8d8', '#ff6f91', '#ffd700']

interface CourseCardProps {
  course: Course
  index: number
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const Icon = iconMap[course.icon_name] || BookOpen
  const accent = accentColors[index % accentColors.length]
  const gradient = cardGradients[index % cardGradients.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      whileHover={{
        scale: 1.03,
        borderColor: accent + '60',
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      style={{
        background: gradient,
        borderRadius: '16px',
        border: '1px solid var(--border)',
        padding: '1.5rem',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        top: '-20px',
        right: '-20px',
        width: '100px',
        height: '100px',
        background: accent + '15',
        borderRadius: '50%',
        filter: 'blur(30px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        width: '44px',
        height: '44px',
        borderRadius: '12px',
        background: accent + '20',
        border: `1px solid ${accent}40`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1rem',
      }}>
        <Icon size={22} color={accent} />
      </div>

      <h3 style={{
        fontSize: '0.95rem',
        fontWeight: 600,
        color: 'var(--text-primary)',
        marginBottom: '0.35rem',
        lineHeight: 1.3,
      }}>
        {course.title}
      </h3>

      <p style={{
        fontSize: '0.8rem',
        color: 'var(--text-secondary)',
        marginBottom: '1rem',
      }}>
        {course.progress}% complete
      </p>

      <div style={{
        background: 'var(--border)',
        borderRadius: '999px',
        height: '6px',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: `${course.progress}%` }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${accent}99, ${accent})`,
            borderRadius: '999px',
          }}
        />
      </div>
    </motion.div>
  )
}