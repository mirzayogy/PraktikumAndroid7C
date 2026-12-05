import { Image } from 'expo-image';
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
    id: number;
    sumberGambar: string;
    judul: string;
    deskripsi: string;
}

const PlaceHolderImage = require('@/assets/images/08.jpeg')

export default function Card({ id, sumberGambar, judul, deskripsi }: Props) {
    return (
        <Pressable onPress={() => {
            router.push({
                pathname: '/details/[id]',
                params: { id: id }
            })
        }}>
            <View style={styles.panel}>
                <Image style={styles.image} source={{ uri: sumberGambar }}></Image>
                <View>
                    <Text style={styles.textWhite}>{judul}</Text>
                    <Text style={styles.textWhiteKecil}>{deskripsi}</Text>
                </View>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    textWhite: {
        fontSize: 20,
        color: '#fff',
    },
    textWhiteKecil: {
        fontSize: 12,
        color: '#fff',
    },
    panel: {
        backgroundColor: '#25292e',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    image: {
        width: 70,
        height: 70,
        borderRadius: 35,
        marginEnd: 24,
    }
});