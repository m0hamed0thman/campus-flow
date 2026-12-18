



import api from './api'

export const getCourses = () => api.get('/courses').then((res) => res.data)



export const createCourse = (course) => api.post('/courses', course).then((res) => res.data)




export const updateCourse = (id, course) => api.put(`/courses/${id}`, course).then((res) => res.data)




// _dependent tells JSON Server to also delete the tasks that belong to this course
export const deleteCourse = (id) => api.delete(`/courses/${id}`, { params: { _dependent: 'tasks' } })
