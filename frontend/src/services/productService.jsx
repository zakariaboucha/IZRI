import BackAxios from "../api/axios";

const productService = {

  getAll: (page = 1, search = "") => {
    return BackAxios.get(`/api/products?page=${page}&search=${search}`);
  },

  create: (formData) => {
    return BackAxios.post("/api/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  update: (id, formData) => {
    return BackAxios.post(`/api/products/${id}?_method=PUT`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  delete: (id) => {
    return BackAxios.delete(`/api/products/${id}`);
  },

  getBestsellers: () => {
    return BackAxios.get("/api/products/bestsellers");
  }

};

export default productService;