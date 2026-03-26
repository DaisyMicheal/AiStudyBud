import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  Lightbulb,
  Newspaper,
  School,
  University,
} from 'lucide-react'

export const studyLevels = [
  {
    id: 'high-school',
    title: 'High school',
    subtitle: 'Foundation subjects and guided explanations',
    icon: GraduationCap,
  },
  {
    id: 'college',
    title: 'Collage / University',
    subtitle: 'Foundation subject s and guided explanations',
    icon: University,
  },
  {
    id: 'self-learning',
    title: 'Self Learning',
    subtitle: 'Foundation subject s and guided explanations',
    icon: BookOpen,
  },
]

export const focusAreas = [
  {
    id: 'exam',
    title: 'Exam & tests',
    subtitle: 'Mock exams, revision notes and study plans',
    icon: School,
  },
  {
    id: 'assignment',
    title: 'Assignment',
    subtitle: 'Task tracking, writing outlines, and due dates',
    icon: ClipboardList,
  },
  {
    id: 'concept',
    title: 'Learning concept',
    subtitle: 'Deep explanation, quick examples and notes',
    icon: Lightbulb,
  },
  {
    id: 'news',
    title: 'News',
    subtitle: 'Industry updates, trends in learning, and insights',
    icon: Newspaper,
  },
]
