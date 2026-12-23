import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { DeleteUser } from "../../api/DeleteUser";
import { GetUsersNew } from "../../api/GetUsersNew";
import { PesanError } from "../../api/PesanError";
type User = {
    id: number;
    nama: string;
    email: string;
};
export default function UserPage() {
    const [data, setData] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [pesanError, setPesanError] = useState('');

    const ambilData = useCallback(() => {
        GetUsersNew()
            .then(result => {
                setData(result.data.data)
                setPesanError('')
            })
            .catch(error => setPesanError(PesanError(error)))
            .finally(() => setIsLoading(false))
    }, []);
    // Data diambil setiap kali halaman ini tampil, termasuk setelah kembali dari form
    useFocusEffect(ambilData);

    const handleUbah = (user: User) => {
        router.push({
            pathname: '/user-form',
            params: { id: user.id, nama: user.nama, email: user.email },
        })
    }
    const handleHapus = (user: User) => {
        Alert.alert('Hapus user', `Yakin ingin menghapus ${user.nama}?`, [
            { text: 'Batal', style: 'cancel' },
            {
                text: 'Hapus',
                style: 'destructive',
                onPress: () => {
                    DeleteUser(user.id)

                        .then(() => ambilData())
                        .catch(error => Alert.alert('Gagal menghapus',
                            PesanError(error)))
                },
            },
        ])
    }

    return (
        <View style={styles.container}>
            <Pressable style={styles.buttonTambah} onPress={() => router.push('/user-form')}>
                < Text style={styles.buttonText} > Tambah User</Text>
            </Pressable >
            <FlatList
                contentContainerStyle={styles.isi}
                data={data}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.panel}>
                        <Text style={styles.nama}>{item.nama}</Text>
                        <Text style={styles.email}>{item.email}</Text>
                        <View style={styles.aksi}>
                            <Pressable style={styles.buttonUbah} onPress={() =>
                                handleUbah(item)}>
                                <Text style={styles.buttonText}>Ubah</Text>
                            </Pressable>
                            <Pressable style={styles.buttonHapus} onPress={() =>
                                handleHapus(item)}>
                                <Text style={styles.buttonText}>Hapus</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text>Belum ada data user</Text>}
            />
        </View >
    );

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    isi: {
        padding: 16,
    },
    tengah: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    panel: {
        backgroundColor: '#25292e',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
    },
    nama: {
        fontSize: 18,
        color: '#fff',
    },
    email: {
        fontSize: 14,
        color: '#fff',
    },

    aksi: {
        flexDirection: 'row',
        gap: 8,

        marginTop: 12,
    },
    buttonTambah: {
        backgroundColor: '#1e7e34',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        marginHorizontal: 16,
        marginTop: 16,
    },
    buttonUbah: {
        backgroundColor: '#1f6fb2',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    buttonHapus: {
        backgroundColor: '#c0392b',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    buttonText: {
        color: '#fff',
    },
});