import { Tabs } from "expo-router";
// import { FontAwesome } from "@expo/vector-icons/FontAwesome";
import FontAwesome from '@react-native-vector-icons/fontawesome';

export default function TabLayout() {
    return (
        <Tabs screenOptions={{ headerShadowVisible: false }}>
            <Tabs.Screen name="index" options={{
                title: "Home", tabBarIcon: ({ color }) => (
                    <FontAwesome name="home" color={color} size={18} />)
            }} />
            <Tabs.Screen name="about" options={{
                title: "About", tabBarIcon: ({ color }) => (
                    <FontAwesome name="info-circle" color={color} size={18} />)
            }} />
        </Tabs>
    )
}