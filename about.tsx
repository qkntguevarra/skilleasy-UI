import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from "react-native";
import { useRouter } from "expo-router";
import * as Font from "expo-font";

export default function About() {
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

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>About SkillEasy</Text>

      <View style={styles.box}>
        <Text style={styles.text}>
          SkillEasy is a learning platform dedicated to helping individuals gain practical skills through
          engaging video lessons. Our goal is to make learning accessible, fun, and effective for everyone.
        </Text>
        <Text style={styles.subheader}>Our Vision</Text>
        <Text style={styles.text}>
          To empower people to grow their talents and turn their passions into valuable skills through
          accessible online learning.
        </Text>
        <Text style={styles.subheader}>Location</Text>
        <Text style={styles.text}>📍 123 SkillEasy Ave, Cubao, Quezon City, Philippines</Text>
        <Text style={styles.subheader}>Founded</Text>
        <Text style={styles.text}>Established in 2025</Text>
      </View>

      <TouchableOpacity onPress={() => router.push("/settings")} style={styles.backButton}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/271/271220.png" }}
          style={styles.backIcon}
        />
        <Text style={styles.backText}>Back to Settings</Text>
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
  loadingContainer: {
    flex: 1,
    backgroundColor: "#362181",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    fontFamily: "Jersey25",
    fontSize: 42,
    color: "#FFFFFF",
    marginBottom: 25,
  },
  box: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 25,
    width: "90%",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1.5,
    elevation: 1,
  },
  subheader: {
    fontFamily: "Jersey25",
    fontSize: 22,
    color: "#362181",
    marginTop: 20,
    marginBottom: 5,
  },
  text: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#000000",
    lineHeight: 25,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 30,
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: "#FFFFFF",
    marginRight: 8,
  },
  backText: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#FFFFFF",
  },
});