import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Font from "expo-font";
import { useRouter } from "expo-router";

export default function AddVideo() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState<string | null>(null);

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

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setThumbnail(result.assets[0].uri);
    }
  };

  const handleUpload = () => {
    const videoData = {
      title,
      description,
      thumbnail,
    };
    console.log("Ready to send to backend:", videoData);
    router.push("/home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add New Video</Text>

      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {thumbnail ? (
          <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
        ) : (
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/992/992651.png" }}
            style={styles.placeholderIcon}
          />
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Video Title"
        placeholderTextColor="#B8A8F0"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Description"
        placeholderTextColor="#B8A8F0"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
        <Text style={styles.uploadText}>Upload</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/home")}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3114/3114883.png" }}
          style={styles.backIcon}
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
  header: {
    fontFamily: "Jersey25",
    fontSize: 42,
    color: "#FFFFFF",
    marginBottom: 40,
  },
  imagePicker: {
    width: 140,
    height: 140,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  thumbnail: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  placeholderIcon: {
    width: 50,
    height: 50,
    tintColor: "#362181",
  },
  input: {
    fontFamily: "Jersey25",
    width: "80%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 12,
    fontSize: 20,
    color: "#362181",
    marginBottom: 20,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  uploadButton: {
    width: "80%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    marginTop: 10,
  },
  uploadText: {
    fontFamily: "Jersey25",
    fontSize: 24,
    color: "#362181",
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
});