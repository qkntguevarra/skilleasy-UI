import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import * as Font from "expo-font";

export default function Settings() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFont() {
      await Font.loadAsync({
        Jersey25: {
          uri: "https://github.com/google/fonts/raw/main/ofl/jersey25/Jersey25-Regular.ttf",
          display: Font.FontDisplay.FALLBACK,
        },
      });
      setFontsLoaded(true);
    }
    loadFont();
  }, []);

  if (!fontsLoaded) return null;

  const handleLogout = async () => {
    router.push("/");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Settings</Text>
      </View>

      <View style={styles.centerContainer}>
        <TouchableOpacity style={styles.option} onPress={() => router.push("/profile")}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/1077/1077063.png" }}
            style={styles.icon}
          />
          <Text style={styles.optionText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={() => router.push("/help")}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/471/471664.png" }}
            style={styles.icon}
          />
          <Text style={styles.optionText}>Help & Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={() => router.push("/about")}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/709/709579.png" }}
            style={styles.icon}
          />
          <Text style={styles.optionText}>About</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>LOG OUT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#362181",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  header: {
    position: "absolute",
    top: 60,
    left: 30,
  },
  logo: {
    fontFamily: "Jersey25",
    fontSize: 42,
    color: "#FFFFFF",
  },
  centerContainer: {
    width: "100%",
    alignItems: "center",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    width: "85%",
    height: 70,
    borderRadius: 12,
    marginBottom: 25,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  icon: {
    width: 30,
    height: 30,
    tintColor: "#362181",
    marginRight: 15,
  },
  optionText: {
    fontFamily: "Jersey25",
    fontSize: 22,
    color: "#000000",
  },
  logoutButton: {
    position: "absolute",
    bottom: 50,
    backgroundColor: "#FF4B4B",
    width: "85%",
    height: 70,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  logoutText: {
    fontFamily: "Jersey25",
    fontSize: 22,
    color: "#FFFFFF",
  },
});