import axios from "axios";

const ApiManager = axios.create({
    baseURL: "https://reqres.in/api", // Ganti dengan URL API yang sesuai
    responseType: "json",
});

export default ApiManager;