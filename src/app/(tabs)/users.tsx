import { FlatList, StyleSheet, View } from "react-native";
import Card from "../../../components/Card";

import { useState } from "react";
import { getUsers } from "../../../api/GetUsers";

export default function Index() {
    const [data, setData] = useState(null);

    getUsers().then((result) => {
        setData(result?.data.data);
    })


    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                renderItem={({ item }) => (
                    <Card
                        id={item.id}
                        sumberGambar={item.avatar}
                        judul={item.first_name}
                        deskripsi={item.last_name}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
});
