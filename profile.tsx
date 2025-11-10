import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import * as Font from "expo-font";
import * as ImagePicker from "expo-image-picker";

export default function Profile() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);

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

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/settings");
    }, 1500);
  };

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Profile</Text>
      </View>

      <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
        {image ? (
          <Image source={{ uri: image }} style={styles.profileImage} />
        ) : (
          <View style={styles.placeholder}>
            <Image
              source={{ uri: "https://cdn-icons-png.flaticon.com/512/1077/1077114.png" }}
              style={styles.placeholderIcon}
            />
            <Text style={styles.placeholderText}>Choose Image</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#BEB9D4"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={[styles.input, styles.bioInput]}
        placeholder="Bio"
        placeholderTextColor="#BEB9D4"
        value={bio}
        onChangeText={setBio}
        multiline
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
        {loading ? <ActivityIndicator color="#000000" /> : <Text style={styles.saveText}>SAVE</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#362181",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingTop: 100,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#362181",
    justifyContent: "center",
    alignItems: "center",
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
  imageContainer: {
    marginTop: 40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 4,
  },
  profileImage: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderIcon: {
    width: 40,
    height: 40,
    tintColor: "#362181",
    marginBottom: 5,
  },
  placeholderText: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#362181",
  },
  input: {
    backgroundColor: "#FFFFFF",
    width: "90%",
    height: 55,
    borderRadius: 10,
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#000000",
    paddingHorizontal: 15,
    marginTop: 25,
  },
  bioInput: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: 15,
  },
  saveButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    width: 170,
    height: 53,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginTop: 40,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1.5,
    elevation: 1,
  },
  saveText: {
    fontFamily: "Jersey25",
    fontSize: 20,
    color: "#000000",
  },
});