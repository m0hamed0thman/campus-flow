import { useState, useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import { DataProvider } from './context/DataContext'
import AppLayout from './layouts/AppLayout'
import Loader from './Loader'            // عدّل المسار حسب مكان الملف
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Tasks from './pages/Tasks'
import TaskDetails from './pages/TaskDetails'
import Calendar from './pages/Calendar'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
export default function App() {
  const [loading, setLoading] = useState(true)   // تظهر في كل تحميل للصفحة

  const handleDone = useCallback(() => setLoading(false), [])

  return (
    <ToastProvider>
      <DataProvider>
        {loading && <Loader onDone={handleDone} />}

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
