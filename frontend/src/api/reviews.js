import BackAxios from './axios';

export const reviewsAPI = {
  getProductReviews: async (productId) => {
    const response = await BackAxios.get(`/api/products/${productId}/reviews`);
    return response.data;
  },

  createReview: async (productId, data) => {
    const response = await BackAxios.post(`/api/products/${productId}/reviews`, data);
    return response.data;
  }
};

export default reviewsAPI;

