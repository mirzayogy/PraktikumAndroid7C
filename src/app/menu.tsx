import { router } from "expo-router";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { setToken } from "../../api/Token";

export default function MenuUtama() {
    const handleBelumTersedia = (nama: string) => {
        Alert.alert(nama, 'Halaman ini belum tersedia')
    }
    const handleLogout = () => {
        setToken('')
        router.replace('/login')
    }
    return (
        <View style={styles.container}>
            <Pressable style={styles.button} onPress={() =>
                handleBelumTersedia('Prodi')}>
                <Text style={styles.buttonText}>Prodi</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() =>
                router.push('/user')}>
                <Text style={styles.buttonText}>User</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() =>
                handleBelumTersedia('Kosong')}>
                <Text style={styles.buttonText}>Kosong</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.buttonLogout]}
                onPress={handleLogout}>

                <Text style={styles.buttonText}>Logout</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignContent: 'flex-start',
        padding: 16,
        backgroundColor: '#fff',
    },
    button: {
        backgroundColor: '#25292e',
        borderRadius: 8,
        width: '48%',
        height: 140,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    buttonLogout: {
        backgroundColor: '#c0392b',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
});