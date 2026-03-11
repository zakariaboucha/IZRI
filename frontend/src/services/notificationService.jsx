import api from '../api/axios';

const notificationService = {
    getNotifications: () => api.get('/api/notifications'),
    markAsRead: (id) => api.post(`/api/notifications/read/${id}`),
    markAllAsRead: () => api.post('/api/notifications/read-all'),
};

export default notificationService;
