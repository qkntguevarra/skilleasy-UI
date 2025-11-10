import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import * as Font from "expo-font";

export default function Home() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [videos, setVideos] = useState([]);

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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>SkillEasy</Text>
        <Text style={styles.slogan}>Learn fast, work easy.</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {videos.length > 0 ? (
          videos.map((video, index) => (
            <View key={index} style={styles.videoBox}>
              <Text style={styles.videoText}>Video</Text>
              <Text style={styles.videoTitle}>{video.title}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.placeholderText}>No videos yet</Text>
        )}
      </ScrollView>

      <View style={styles.floatingMenu}>
        <TouchableOpacity onPress={() => router.push("/lessons")} style={styles.menuButton}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/3018/3018864.png" }}
            style={styles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/addvideo")} style={styles.menuButton}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/992/992651.png" }}
            style={styles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/home")} style={styles.menuButton}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/1946/1946488.png" }}
            style={styles.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/settings")} style={styles.menuButton}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/503/503822.png" }}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#362181",
    alignItems: "center",
    paddingTop: 60,
  },
  header: {
    alignSelf: "flex-start",
    marginLeft: 30,
    marginBottom: 30,
  },
  logo: {
    fontFamily: "Jersey25",
    fontSize: 42,
    color: "#FFFFFF",
  },
  slogan: {
    fontFamily: "Jersey25",
    fontSize: 16,
    color: "#D1C3FF",
  },
  scrollContainer: {
    alignItems: "center",
    paddingBottom: 140,
  },
  videoBox: {
    backgroundColor: "#FFFFFF",
    width: "85%",
    height: 130,
    borderRadius: 12,
    marginBottom: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  videoText: {
    fontFamily: "Jersey25",
    fontSize: 20,
    color: "#000000",
  },
  videoTitle: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#5C5C5C",
    marginTop: 5,
  },
  placeholderText: {
    fontFamily: "Jersey25",
    fontSize: 20,
    color: "#D1C3FF",
    marginTop: 100,
  },
  floatingMenu: {
    position: "absolute",
    bottom: 35,
    backgroundColor: "#FFFFFF",
    width: 280,
    height: 65,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  menuButton: {
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    height: 50,
  },
  icon: {
    width: 30,
    height: 30,
    tintColor: "#362181",
  },
});