import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="menu" options={{ headerTitle: 'Menu Utama' }} />
            <Stack.Screen name="details/[id]" options={{
                headerTitle: "Detail",
                headerTransparent: true,
                headerTintColor: "#fff",
            }} />
            <Stack.Screen name="user" options={{ headerTitle: 'User' }} />
            <Stack.Screen name="user-form" options={{ headerTitle: 'Tambah User' }} />
        </Stack>
    )
}