import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";
import * as Font from "expo-font";
import { useRouter } from "expo-router";

export default function Lessons() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [lessons, setLessons] = useState([]);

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
      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/home")}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3114/3114883.png" }}
          style={styles.backIcon}
        />
      </TouchableOpacity>

      <Text style={styles.header}>Lessons</Text>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {lessons.length > 0 ? (
          lessons.map((lesson, index) => (
            <TouchableOpacity key={index} style={styles.lessonCard}>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <Text style={styles.lessonDesc}>{lesson.description}</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.placeholderText}>No lessons available yet</Text>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.addLessonButton}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/992/992651.png" }}
          style={styles.addIcon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#362181",
    alignItems: "center",
    paddingTop: 80,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 25,
  },
  backIcon: {
    width: 28,
    height: 28,
    tintColor: "#FFFFFF",
  },
  header: {
    fontFamily: "Jersey25",
    fontSize: 42,
    color: "#FFFFFF",
    marginBottom: 40,
  },
  scrollContainer: {
    alignItems: "center",
    paddingBottom: 150,
  },
  lessonCard: {
    backgroundColor: "#FFFFFF",
    width: "85%",
    borderRadius: 10,
    padding: 20,
    marginBottom: 25,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  lessonTitle: {
    fontFamily: "Jersey25",
    fontSize: 22,
    color: "#362181",
    marginBottom: 8,
  },
  lessonDesc: {
    fontFamily: "Jersey25",
    fontSize: 16,
    color: "#5C5C5C",
  },
  placeholderText: {
    fontFamily: "Jersey25",
    fontSize: 20,
    color: "#D1C3FF",
    marginTop: 100,
  },
  addLessonButton: {
    position: "absolute",
    bottom: 35,
    right: 30,
    backgroundColor: "#FFFFFF",
    width: 60,
    height: 60,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  addIcon: {
    width: 30,
    height: 30,
    tintColor: "#362181",
  },
});