import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
const REST_API_BASE_URL = `${API_BASE_URL}/api/employees`

export const listEmployees = () => axios.get(REST_API_BASE_URL)

export const addEmployee = (employee) => axios.post(REST_API_BASE_URL, employee)

export const getEmployee = (id) => axios.get(`${REST_API_BASE_URL}/${id}`)

export const updateEmployee = (id, employee) => axios.put(`${REST_API_BASE_URL}/${id}`, employee)

export const deleteEmployee = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`)