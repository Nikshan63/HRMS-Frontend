import axios from 'axios'

// ─────────────────────────────────────────────────────────────
// BASE URL
// Local dev  → Vite proxy → http://localhost:8080
// Production → set VITE_API_URL in Vercel environment variables
//              VITE_API_URL = https://your-app.onrender.com/api
// ─────────────────────────────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({ baseURL: BASE_URL })

export const mapRecord = (r) => ({
  id:                r.recordId,
  employeeName:      r.employee?.employeeName                  || '',
  employeeId:        r.employee?.employeeId                    || '',
  department:        r.employee?.department?.departmentName    || '',
  trainingModule:    r.module?.moduleName                      || '',
  trainingType:      r.module?.trainingType                    || '',
  instructor:        r.instructorName                          || '',
  status:            r.status                                  || '',
  issueDate:         r.issueDate                               || '',
  certificateNumber: r.certificateNumber                       || '',
  certificateFile:   r.fileName                                || '',
  remarks:           r.remarks                                 || '',
})

export const mapEmployee = (e) => ({
  employeeId:   e.employeeId                       || '',
  employeeName: e.employeeName                     || '',
  department:   e.department?.departmentName       || '',
})

export const trainingAPI = {

  // POST /api/certificates/save  — multipart/form-data
  create: async (formData, file) => {
    const data = new FormData()
    data.append('employeeName',     formData.employeeName)
    data.append('employeeId',       formData.employeeId)
    data.append('department',       formData.department)
    data.append('trainingModule',   formData.trainingModule)
    data.append('trainingType',     formData.trainingType)
    data.append('instructor',       formData.instructor)
    data.append('status',           formData.status)
    if (formData.issueDate)         data.append('issueDate',         formData.issueDate)
    if (formData.certificateNumber) data.append('certificateNumber', formData.certificateNumber)
    if (formData.remarks)           data.append('remarks',           formData.remarks)
    if (file)                       data.append('certificateFile',   file)
    return api.post('/certificates/save', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  // GET /api/certificates/employee/{employeeId}
  getByEmployeeId: async (employeeId) => {
    const res = await api.get(`/certificates/employee/${employeeId}`)
    return { data: res.data.map(mapRecord) }
  },

  // GET /api/certificates/all  — Admin
  getAll: async () => {
    const res = await api.get('/certificates/all')
    return { data: res.data.map(mapRecord) }
  },

  // GET /api/certificates/employees  — Admin
  getAllEmployees: async () => {
    const res = await api.get('/certificates/employees')
    return { data: res.data.map(mapEmployee) }
  },

  // GET /api/certificates/status/{status}
  getByStatus: async (status) => {
    const res = await api.get(`/certificates/status/${status}`)
    return { data: res.data.map(mapRecord) }
  },

  // GET /api/certificates/department/{name}
  getByDepartment: async (dept) => {
    const res = await api.get(`/certificates/department/${encodeURIComponent(dept)}`)
    return { data: res.data.map(mapRecord) }
  },

  // GET /api/certificates/download/{recordId}
  downloadCertificate: async (recordId) => {
    return api.get(`/certificates/download/${recordId}`, { responseType: 'blob' })
  },
}

export default api
