import BackAxios from "../api/axios";

const offerService = {
    /** Public – fetch currently active offers */
    getActive: () => BackAxios.get("/api/offers"),

    /** Admin – fetch all offers (including expired) */
    adminGetAll: () => BackAxios.get("/api/admin/offers"),

    /** Admin – create an offer (triggers notifications) */
    adminCreate: (data) => BackAxios.post("/api/admin/offers", data),

    /** Admin – update an offer */
    adminUpdate: (id, data) => BackAxios.put(`/api/admin/offers/${id}`, data),

    /** Admin – delete an offer */
    adminDelete: (id) => BackAxios.delete(`/api/admin/offers/${id}`),
};

export default offerService;
