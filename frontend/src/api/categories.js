import BackAxios from './axios';

export const categoriesAPI = {
  // Get all categories
  getCategories: async () => {
    const response = await BackAxios.get('/api/categories');
    return response.data; // Direct array, not wrapped in data property
  },

  
  getCategory: async (id) => {
    const response = await BackAxios.get(`/api/categories/${id}`);
    return response.data;
  }
  
};

export default categoriesAPI;
