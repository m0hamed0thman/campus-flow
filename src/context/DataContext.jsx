import { createContext, useContext, useEffect, useState } from 'react'
import { getErrorMessage } from '../services/api'
import { getCourses, createCourse, updateCourse, deleteCourse } from '../services/courseService'
import { getTasks, createTask, updateTask, updateTaskStatus, deleteTask } from '../services/taskService'
import { getProfile, updateProfile } from '../services/profileService'
import { applyTheme } from '../utils/theme'
import { useToast } from './ToastContext'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const { showToast } = useToast()
  const [courses, setCourses] = useState([])
  const [tasks, setTasks] = useState([])
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadAll() {
    setLoading(true)
    setError('')
    try {
      const [courseData, taskData, profileData] = await Promise.all([getCourses(), getTasks(), getProfile()])
      setCourses(courseData)
      setTasks(taskData)
      setProfile(profileData)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAll()
  }, [])

  useEffect(() => {
    if (profile?.theme) applyTheme(profile.theme)
  }, [profile?.theme])

  const reloadCourses = async () => setCourses(await getCourses())
  const reloadTasks = async () => setTasks(await getTasks())
  const reloadProfile = async () => setProfile(await getProfile())

  // Runs an API call, re-fetches the latest data, then shows a toast.
  // Returns true on success so forms know when they can close.
  async function runAction(apiCall, successMessage, reload) {
    try {
      await apiCall()
      await reload()
      showToast(successMessage, 'success')
      return true
    } catch (err) {
      showToast(getErrorMessage(err), 'error')
      return false
    }
  }

  const value = {
    courses,
    tasks,
    profile,
    loading,
    error,
    reload: loadAll,
    addCourse: (data) => runAction(() => createCourse(data), 'Course created', reloadCourses),
    editCourse: (id, data) => runAction(() => updateCourse(id, data), 'Course updated', reloadCourses),
    removeCourse: (id) =>
      runAction(() => deleteCourse(id), 'Course deleted', () => Promise.all([reloadCourses(), reloadTasks()])),
    addTask: (data) => runAction(() => createTask(data), 'Task created', reloadTasks),
    editTask: (task, changes) => runAction(() => updateTask(task.id, { ...task, ...changes }), 'Task updated', reloadTasks),
    changeTaskStatus: (task, status) =>
      runAction(() => updateTaskStatus(task.id, status), `Marked as ${status.replace('-', ' ')}`, reloadTasks),
    removeTask: (id) => runAction(() => deleteTask(id), 'Task deleted', reloadTasks),
    saveProfile: (changes) => runAction(() => updateProfile(changes), 'Settings saved', reloadProfile),
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  return useContext(DataContext)
}
