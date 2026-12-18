import { createContext, useContext, useState } from 'react'
import { useData } from './DataContext'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import TaskForm from '../components/TaskForm'
import CourseForm from '../components/CourseForm'

const ModalContext = createContext(null)

// One place that owns every popup: task form, course form and delete confirmations.
// Any page can open them with the functions from useModals().
export function ModalProvider({ children }) {
  const { removeTask, removeCourse } = useData()
  const [modal, setModal] = useState(null)
  const [busy, setBusy] = useState(false)

  const close = () => setModal(null)

  const value = {
    openTaskForm: (options = {}) => setModal({ type: 'task', ...options }),
    openCourseForm: (options = {}) => setModal({ type: 'course', ...options }),
    askDeleteTask: (task, onDone) => setModal({ type: 'delete-task', task, onDone }),
    askDeleteCourse: (course, onDone) => setModal({ type: 'delete-course', course, onDone }),
  }

  async function confirmDelete() {
    setBusy(true)
    const deleted =
      modal.type === 'delete-task' ? await removeTask(modal.task.id) : await removeCourse(modal.course.id)
    setBusy(false)
    if (deleted) {
      const onDone = modal.onDone
      close()
      if (onDone) onDone()
    }
  }

  return (
    <ModalContext.Provider value={value}>
      {children}

      {modal?.type === 'task' && (
        <Modal
          title={modal.task ? 'Edit task' : 'New task'}
          description={modal.task ? 'Update the details below.' : 'Add a task to one of your courses.'}
          onClose={close}
        >
          <TaskForm
            task={modal.task}
            defaultCourseId={modal.defaultCourseId}
            defaultDueDate={modal.defaultDueDate}
            onClose={close}
          />
        </Modal>
      )}

      {modal?.type === 'course' && (
        <Modal
          title={modal.course ? 'Edit course' : 'New course'}
          description={modal.course ? 'Update the course details.' : 'Add a course to organise your tasks.'}
          onClose={close}
        >
          <CourseForm course={modal.course} onClose={close} />
        </Modal>
      )}

      {modal?.type === 'delete-task' && (
        <ConfirmDialog
          title="Delete this task?"
          message={`"${modal.task.title}" will be permanently removed.`}
          busy={busy}
          onConfirm={confirmDelete}
          onCancel={close}
        />
      )}

      {modal?.type === 'delete-course' && (
        <ConfirmDialog
          title="Delete this course?"
          message={`"${modal.course.name}" and all of its tasks will be permanently removed.`}
          busy={busy}
          onConfirm={confirmDelete}
          onCancel={close}
        />
      )}
    </ModalContext.Provider>
  )
}

export function useModals() {
  return useContext(ModalContext)
}
