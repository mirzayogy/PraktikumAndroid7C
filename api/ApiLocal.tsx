import axios from "axios";
const ApiLocal = axios.create({
    baseURL: "http://172.20.10.2/api_prodi/api",
    responseType: "json",
});

export default ApiLocal;