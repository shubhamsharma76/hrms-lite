import axios from 'axios';

const API = axios.create({ baseURL: 'https://hrms-lite-7io0.onrender.com' });

export const getEmployees = () => API.get('/employees').then(res => res.data);
export const addEmployee = (data) => API.post('/employees', data).then(res => res.data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
export const markAttendance = (data) => API.post('/attendance', data);
export const getAttendanceHistory = (empId) => API.get(`/attendance/${empId}`).then(res => res.data);
export const getSummary = () => API.get('/dashboard/summary').then(res => res.data);