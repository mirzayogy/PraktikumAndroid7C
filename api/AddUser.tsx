import ApiLocal from "./ApiLocal";
import { getToken } from "./Token";

interface AddUserData {
    nama: string;
    email: string;
    password: string;
}

export const AddUser = async (data: AddUserData) => {
    try {
        const response = await ApiLocal.post('/users', data, {
            headers: {
                'Authorization': `Bearer ${getToken()}`,
            },
        });
        return response;
    } catch (error) {
        console.log("Error AddUser:", error);
        throw error;
    }
};