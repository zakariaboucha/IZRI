import BackAxios from "../api/axios";

const appointmentService = {
    bookAppointment: (data) => {
        return BackAxios.post("/api/appointments", data);
    },
    getBookedSlots: (date) => {
        return BackAxios.get(`/api/appointments/booked-slots?date=${date}`);
    },
    async getUserAppointments() {
        return BackAxios.get(`/api/user-appointments`);
    },
    async cancelAppointment(id) {
        return BackAxios.patch(`/api/user-appointments/${id}/cancel`);
    },
    async deleteAppointment(id) {
        return BackAxios.delete(`/api/user-appointments/${id}`);
    }
};

export default appointmentService;
