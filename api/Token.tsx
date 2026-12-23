// Menyimpan token login selama aplikasi terbuka
let token = '';
export const setToken = (tokenBaru: string) => {
    token = tokenBaru;
};
export const getToken = () => token;