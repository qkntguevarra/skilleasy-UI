import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import * as Font from "expo-font";

export default function Signup() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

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
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Sign up to get started</Text>

      <View style={styles.inputContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.freepik.com/512/456/456212.png" }}
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#BEB9D4"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      <View style={styles.inputContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/732/732200.png" }}
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#BEB9D4"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.inputContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/2889/2889676.png" }}
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#BEB9D4"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <View style={styles.inputContainer}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/2889/2889676.png" }}
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#BEB9D4"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
      </View>

      <TouchableOpacity style={styles.button} activeOpacity={0.85}>
        <View style={styles.innerShadow}>
          <Text style={styles.buttonText}>SIGN UP</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.loginText}>
          Already have an account? <Text style={styles.loginLink}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#362181",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 60,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#362181",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontFamily: "Jersey25",
    fontSize: 60,
    color: "#FFFFFF",
    marginBottom: 25,
  },
  subtitle: {
    fontFamily: "Jersey25",
    fontSize: 22,
    color: "#FFFFFF",
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 15,
    width: "90%",
    height: 55,
    marginBottom: 25,
  },
  icon: {
    width: 22,
    height: 22,
    tintColor: "#362181",
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#000000",
  },
  button: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    width: 170,
    height: 53,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginTop: 30,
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
    fontSize: 20,
    color: "#000000",
  },
  loginText: {
    color: "#FFFFFF",
    fontFamily: "Jersey25",
    fontSize: 18,
    marginTop: 40,
  },
  loginLink: {
    color: "#D1C3FF",
  },
});