import BackAxios from './axios';

export const productsAPI = {
  // Get all products with optional search and pagination
  getProducts: async (params = {}) => {
    const queryParams = new URLSearchParams();
    
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        queryParams.append(key, params[key]);
      }
    });
    
    const response = await BackAxios.get(`/api/products?${queryParams.toString()}`);
    return response.data;
  },

  // Get single product by ID
  getProduct: async (id) => {
    const response = await BackAxios.get(`/api/products/${id}`);
    return response.data;
  },

  // Get related products by product ID
  getRelatedProducts: async (id) => {
    const response = await BackAxios.get(`/api/products/${id}/related`);
    return response.data;
  },

  // Get dynamic attributes for filters (frame types, colors, etc)
  getAttributes: async (type) => {
    const response = await BackAxios.get(`/api/attributes/${type}`);
    return response.data;
  },
};

export default productsAPI;
