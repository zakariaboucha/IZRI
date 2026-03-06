import axios from "axios";

const BackAxios = axios.create({
    baseURL : 'http://localhost:8000/' ,
    withCredentials :true,
    withXSRFToken: true,    
})


export default BackAxios
