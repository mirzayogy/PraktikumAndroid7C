import ApiLocal from "./ApiLocal";
import { getToken } from "./Token";
// Mengambil data user dari API lokal (api_prodi), perlu token login
export const GetUsersNew = async () => {
    try {
        const response = await ApiLocal.get('/users', {
            headers: {
                'Authorization': `Bearer ${getToken()}`,
            },
        });
        return response;
    } catch (error) {
        console.log("Error GetUsersNew:", error);
        throw error;
    }
};