import api from './api'

export const getProfile = () => api.get('/profile').then((res) => res.data)

export const updateProfile = (changes) => api.patch('/profile', changes).then((res) => res.data)
