import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

const profileImage = require("@/assets/images/snappy.png")

export default function Profil() {
    return (
        <View style={styles.profil}>
            <Image style={styles.gambarProfil} source={profileImage}></Image>
            <View style={styles.teksContainer}>
                <Text style={styles.teksTebal}>Snappy Professor</Text>
                <Text>always@email.com</Text>
                <Text>+6266778899</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    gambarProfil: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginEnd: 16,
    },
    profil: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        height: 72,
    },
    teksTebal: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    teksContainer: {
        justifyContent: "space-around",
        flex: 1,
        height: "100%",
    }
});
