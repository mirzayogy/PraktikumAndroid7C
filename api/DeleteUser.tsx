import ApiLocal from "./ApiLocal";
import { getToken } from "./Token";
export const DeleteUser = async (id: number) => {
    try {
        const response = await ApiLocal.delete(`/users/${id}`, {
            headers: {
                'Authorization': `Bearer ${getToken()}`,
            },
        });
        return response;
    } catch (error) {
        console.log("Error DeleteUser:", error);
        throw error;
    }
};
