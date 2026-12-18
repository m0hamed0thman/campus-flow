// Regenerates db.json with sample data whose dates are relative to today.
// Run it with: npm run seed
import { writeFileSync } from 'node:fs'

function dateKey(offsetDays) {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function stamp(daysAgo, hour = 10) {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hour, 15, 0, 0)
  return date.toISOString()
}

const courses = [
  { id: 1, name: 'Software Engineering', code: 'SE301', instructor: 'Dr. Amira Khalil', color: '#4650D8', description: 'Requirements, design patterns, testing and agile delivery in a team project.' },
  { id: 2, name: 'Machine Learning', code: 'CS352', instructor: 'Dr. Karim Saleh', color: '#12877F', description: 'Supervised and unsupervised learning, model evaluation and neural networks.' },
  { id: 3, name: 'Mobile App Development', code: 'IS341', instructor: 'Eng. Mona Fathy', color: '#D2573B', description: 'Building cross-platform apps: layouts, state management and device APIs.' },
  { id: 4, name: 'Database Systems', code: 'IS311', instructor: 'Dr. Tarek Nabil', color: '#B7791F', description: 'Relational modelling, normalization, SQL and transaction management.' },
  { id: 5, name: 'Human-Computer Interaction', code: 'IS362', instructor: 'Dr. Layla Mansour', color: '#8A4FA0', description: 'User research, prototyping, usability testing and interface evaluation.' },
  { id: 6, name: 'Operating Systems', code: 'CS321', instructor: 'Dr. Omar Ezzat', color: '#3C8D5A', description: 'Processes, scheduling, memory management and file systems.' },
]

// [title, courseId, dueInDays, priority, status, description, completedDaysAgo]
const taskRows = [
  ['Submit SRS document draft', 1, 2, 'high', 'in-progress', 'Functional and non-functional requirements, use cases and the glossary.'],
  ['Sprint retrospective notes', 1, -1, 'medium', 'todo', 'Write what went well, what did not, and two actions for the next sprint.'],
  ['UML class diagrams', 1, -5, 'medium', 'completed', 'Class diagrams for the booking module.', 6],
  ['Peer review of sprint backlog', 1, -2, 'low', 'completed', 'Review the backlog of the neighbouring team and leave comments.', 2],
  ['Linear regression lab report', 2, 4, 'high', 'todo', 'Fit the housing dataset, plot residuals and discuss the error metrics.'],
  ['Read chapter 5: neural networks', 2, 1, 'low', 'in-progress', 'Focus on backpropagation and activation functions.'],
  ['Kaggle mini-competition entry', 2, 9, 'medium', 'todo', 'Submit one model with a short write-up of the feature engineering.'],
  ['Build task list screen', 3, 3, 'high', 'in-progress', 'ListView with swipe to complete and a floating add button.'],
  ['Set up Firebase authentication', 3, -3, 'high', 'completed', 'Email sign-in and password reset flow.', 3],
  ['State management quiz prep', 3, 6, 'medium', 'todo', 'Provider and Riverpod: when to use which.'],
  ['ER diagram for library system', 4, -2, 'high', 'todo', 'Entities, relationships and cardinalities for members, books and loans.'],
  ['SQL joins practice set', 4, 5, 'low', 'completed', 'Inner, outer and self joins on the sample schema.', 1],
  ['Normalization worksheet', 4, 7, 'medium', 'todo', 'Bring the three given tables to 3NF.'],
  ['Usability test plan', 5, 2, 'medium', 'in-progress', 'Tasks, participants, success metrics and the test script.'],
  ['Heuristic evaluation report', 5, 12, 'high', 'todo', 'Evaluate the campus portal against the ten usability heuristics.'],
  ['Wireframes for the campus app', 5, -4, 'medium', 'completed', 'Low-fidelity wireframes for five key screens.', 5],
  ['Process scheduling assignment', 6, 8, 'high', 'todo', 'Simulate round robin and shortest job first and compare waiting times.'],
  ['Deadlock detection summary', 6, -5, 'low', 'completed', 'One-page summary with a resource allocation graph.', 0],
  ['Midterm revision plan', 6, 10, 'medium', 'todo', 'Split chapters 1 to 6 over the available study days.'],
]

const tasks = taskRows.map(([title, courseId, due, priority, status, description, doneAgo], index) => {
  const completedAt = status === 'completed' ? stamp(doneAgo, 15) : null
  return {
    id: index + 1,
    title,
    description,
    courseId,
    dueDate: dateKey(due),
    priority,
    status,
    createdAt: stamp(20 - (index % 9), 9),
    updatedAt: completedAt || stamp(index % 6, 11 + (index % 5)),
    completedAt,
  }
})

const profile = {
  id: 1,
  name: 'Nour Hassan',
  email: 'nour.hassan@student.edu',
  university: 'Nile Valley University',
  faculty: 'Faculty of Computers and Information',
  level: 'Third year',
  bio: 'Software engineering student who plans every semester in Campus Flow.',
  theme: 'light',
  weeklyGoal: 8,
}

writeFileSync(new URL('../db.json', import.meta.url), JSON.stringify({ courses, tasks, profile }, null, 2))
console.log(`db.json written: ${courses.length} courses, ${tasks.length} tasks`)
