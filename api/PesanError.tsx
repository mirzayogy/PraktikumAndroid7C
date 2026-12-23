import { isAxiosError } from "axios";
// Mengubah error dari server menjadi pesan yang bisa ditampilkan ke pengguna
export const PesanError = (error: unknown): string => {
    if (!isAxiosError(error) || !error.response) {
        return 'Terjadi masalah saat menghubungi server';
    }
    if (error.response.status === 401) {
        return 'Sesi login berakhir, silakan login kembali';
    }
    // Error validasi (422): gabungkan pesan dari setiap kolom
    const errors = error.response.data?.errors;
    if (errors) {
        return Object.values(errors).flat().join('\n');
    }
    return error.response.data?.message ?? 'Terjadi kesalahan pada server';
};