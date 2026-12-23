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
      <Tabs.Screen name="users" options={{
        title: "Users", tabBarIcon: ({ color }) => (
          <FontAwesome name="users" color={color} size={18} />)
      }} />
      <Tabs.Screen name="login" options={{
        title: "Login", tabBarIcon: ({ color }) => (
          <FontAwesome name="sign-in" color={color} size={18} />)
      }} />
      <Tabs.Screen name="about" options={{
        title: "About", tabBarIcon: ({ color }) => (
          <FontAwesome name="info-circle" color={color} size={18} />)
      }} />
    </Tabs>
  )
}