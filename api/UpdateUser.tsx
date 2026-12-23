import ApiLocal from "./ApiLocal";
import { getToken } from "./Token";
interface UpdateUserData {
    nama: string;
    email: string;
    password: string; // kosongkan jika password tidak diganti
}
export const UpdateUser = async (id: number, data: UpdateUserData) => {
    try {
        const response = await ApiLocal.put(`/users/${id}`, data, {
            headers: {
                'Authorization': `Bearer ${getToken()}`,
            },
        });
        return response;
    } catch (error) {
        console.log("Error UpdateUser:", error);
        throw error;
    }
};