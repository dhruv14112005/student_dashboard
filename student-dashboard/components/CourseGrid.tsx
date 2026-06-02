import { supabase } from '@/lib/supabase'
import { Course } from '@/lib/types'
import CourseCard from '@/components/CourseCard'

async function getCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) {
    console.error('Error fetching courses:', error)
    return []
  }

  return data as Course[]
}

export default async function CourseGrid() {
  const courses = await getCourses()

  if (courses.length === 0) {
    return (
      <p style={{ color: 'var(--text-secondary)', padding: '1rem' }}>
        No courses found.
      </p>
    )
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
      gap: '1.25rem',
    }}>
      {courses.map((course, index) => (
  <CourseCard key={course.id} course={course} index={index} />
))}
    </div>
  )
}