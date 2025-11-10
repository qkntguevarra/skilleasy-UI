import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import * as Font from "expo-font";

export default function App() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFont() {
      try {
        await Font.loadAsync({
          Jersey25: {
            uri: "https://github.com/google/fonts/raw/main/ofl/jersey25/Jersey25-Regular.ttf",
            display: Font.FontDisplay.FALLBACK,
          },
        });
        setFontsLoaded(true);
      } catch (error) {
        console.error("Failed to load font:", error);
      }
    }
    loadFont();
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SkillEasy</Text>
      <Text style={styles.subtitle}>Learn fast, work easy.</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/login")}
        activeOpacity={0.85}
      >
        <View style={styles.innerShadow}>
          <Text style={styles.buttonText}>GET STARTED</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#362181",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#362181",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontFamily: "Jersey25",
    fontSize: 68,
    color: "#FFFFFF",
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: "Jersey25",
    fontSize: 26,
    color: "#FFFFFF",
    marginBottom: 200,
  },
  button: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    width: 170,
    height: 53,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  innerShadow: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1.5,
    elevation: 1,
  },
  buttonText: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#000000",
    textAlign: "center",
  },
});