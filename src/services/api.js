
import axios from 'axios';

const API_URL = 'https://690060a3ff8d792314b98cc4.mockapi.io/student-directory/students';

export const studentAPI = {
    async getAllStudents() {
        try {
            const response = await axios.get(API_URL);
            return response.data;
        } catch (error) {
            console.error('Студенттерді алу қатесі:', error);
            throw error;
        }
    },

    async createStudent(studentData) {
        try {
            const response = await axios.post(API_URL, studentData);
            return response.data;
        } catch (error) {
            console.error('Студент қосу қатесі:', error);
            throw error;
        }
    },

    async updateStudent(id, studentData) {
        try {
            const response = await axios.put(`${API_URL}/${id}`, studentData);
            return response.data;
        } catch (error) {
            console.error('Студент жаңарту қатесі:', error);
            throw error;
        }
    },

    async deleteStudent(id) {
        try {
            await axios.delete(`${API_URL}/${id}`);
        } catch (error) {
            console.error('Студент жою қатесі:', error);
            throw error;
        }
    }
};