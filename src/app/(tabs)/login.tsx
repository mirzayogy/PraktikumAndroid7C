import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Login } from "../../../api/Login";
import { setToken } from "../../../api/Token";

export default function LoginPage() {
    const [email, setEmail] = useState('admin@kampus.ac.id');
    const [password, setPassword] = useState('password123');
    const [isLoading, setIsLoading] = useState(false)
    const handleLogin = () => {
        if (!email || !password) {
            return Alert.alert('Kosong', 'Isi email dan password')
        }
        setIsLoading(true)
        Login({
            email: email.toLowerCase(),
            password: password,
        })
            .then(result => {
                console.log(result.data)
                if (result.data.status) {
                    setToken(result.data.token)
                    router.replace('/menu')
                } else {
                    Alert.alert('Login gagal', 'Email atau password salah')
                }
            })
            .catch(error => {
                if (error.response?.status == 401 || error.response?.status == 422) {
                    Alert.alert('Login gagal', 'Email atau password salah')
                } else {
                    Alert.alert('Login gagal', 'Terjadi masalah saat menghubungi server')
                }
            })
            .finally(() => setIsLoading(false))
    }
    return (
        <View style={styles.container}>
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
                style={styles.input}
            />
            <Pressable style={styles.button} onPress={handleLogin}
                disabled={isLoading}>
                <Text style={styles.buttonText}>{isLoading ? 'Memproses...' :
                    'Login'}</Text>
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
        borderWidth: 1, borderRadius: 8,
        paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, backgroundColor:
            '#fff',
    },
    button: {
        backgroundColor: '#25292e',
        borderRadius: 8,
        paddingVertical: 12, alignItems: 'center', marginTop: 16,
    },
    buttonText: {
        color: '#fff'
    }
});