import ApiLocal from './ApiLocal';
interface LoginData {
    email: string;
    password: string;
}
export const Login = async (data: LoginData) => {
    try {
        const result = await ApiLocal('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            data: data,
        });
        return result;
    } catch (error) {
        console.log("Error login:", error);
        throw error;
    }
};