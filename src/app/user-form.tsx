import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AddUser } from "../../api/AddUser";
import { PesanError } from "../../api/PesanError";
import { UpdateUser } from "../../api/UpdateUser";
export default function UserForm() {
    // Jika ada id berarti mengubah user, jika tidak ada berarti menambah user
    const params = useLocalSearchParams<{
        id?: string, nama?: string, email?: string
    }>();
    const isUbah = !!params.id;
    const [nama, setNama] = useState(params.nama ?? '');
    const [email, setEmail] = useState(params.email ?? '');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const handleSimpan = () => {
        if (!nama.trim() || !email.trim()) {
            return Alert.alert('Kosong', 'Isi nama dan email')
        }
        if (!isUbah && !password) {
            return Alert.alert('Kosong', 'Isi password')
        }
        const data = {
            nama: nama.trim(),
            email: email.trim().toLowerCase(),
            password: password,
        }
        setIsLoading(true)
        const request = isUbah ? UpdateUser(Number(params.id), data) : AddUser(data)
        request
            .then(() => router.back())
            .catch(error => Alert.alert('Gagal menyimpan', PesanError(error)))
            .finally(() => setIsLoading(false))
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{
                headerTitle: isUbah ? 'Ubah User' : 'Tambah User'
            }} />
            <Text>Nama</Text>
            <TextInput
                value={nama}
                onChangeText={setNama}
                style={styles.input}
            />
            <Text>Email</Text>
            <TextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
            />
            <Text>Password</Text>
            <TextInput
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholder={isUbah ? 'Kosongkan jika tidak diganti' : 'Minimal 8 karakter'}
                placeholderTextColor="#888"
                style={styles.input}
            />
            <Pressable style={styles.button} onPress={handleSimpan}
                disabled={isLoading}>
                <Text style={styles.buttonText}>{isLoading ? 'Menyimpan...' :
                    'Simpan'}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: '#000',
        backgroundColor: '#fff',
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#25292e',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 4,
    },
    buttonText: {
        color: '#fff',
    },
});