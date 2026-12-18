import { Routes, Route } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import { DataProvider } from './context/DataContext'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Tasks from './pages/Tasks'
import TaskDetails from './pages/TaskDetails'
import Calendar from './pages/Calendar'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ToastProvider>
      <DataProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="courses" element={<Courses />} />
            <Route path="courses/:id" element={<CourseDetails />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="tasks/:id" element={<TaskDetails />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </DataProvider>
    </ToastProvider>
  )
}
