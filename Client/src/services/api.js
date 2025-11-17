import axios from 'axios'

const api = axios.create({
  baseURL: 'https://localhost:7006/api', 
})
export const ExcelImportService = {
    importExcel: async (file, onUploadProgress) => {
        const formData = new FormData();
        formData.append('File', file); // שם השדה חייב להתאים ל־DTO שלך

        return api.post(`/ExcelImport/import`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
            onUploadProgress,
        });
    }
};

export const FamiliesService = {
  getAll: () => api.get('/families'),
  getById: (id) => api.get(`/families/${id}`),
  create: (payload) => api.post('/families', payload),
  update: (id, payload) => api.put(`/families/${id}`, payload),
  remove: (id) => api.delete(`/families/${id}`),
}

export const StudentsService = {
  getAll: () => api.get('/students'),
  getStudentsByFamilyId: (familyId) => api.get(`/students/${familyId}`),
  getById: (id) => api.get(`/students/${id}`),
  create: (payload) => api.post('/students', payload),
  update: (id, payload) => api.put(`/students/${id}`, payload),
  remove: (id) => api.delete(`/students/${id}`),
  addCourse: (studentId, courseId) => api.post(`/students/${studentId}/courses`, { courseId })
}
export const StudentCourseService = {
create: (payload) => api.post('/studentCourses', payload),
getAllByStudentIdAsync : (studentId) => api.get(`/StudentCourses/student/${studentId}`),
update: (id, payload) => api.put(`/studentCourses/${id}`, payload),
delete: ( courseId) => api.delete(`/studentCourses/${courseId}`)

}
export const CoursesService = {
  getAll: () => api.get('/courses'),
  getById: (id) => api.get(`/courses/${id}`),
  create: (payload) => api.post('/courses', payload),
  update: (id, payload) => api.put(`/courses/${id}`, payload),
  delete: (id) => api.delete(`/courses/${id}`),
}
export const TeachersService = {
  getAll: () => api.get('/teachers'),
  getById: (id) => api.get(`/teachers/${id}`),
  create: (payload) => api.post('/teachers', payload),
  update: (id, payload) => api.put(`/teachers/${id}`, payload),
  delete: (id) => api.delete(`/teachers/${id}`),
}


export default api
