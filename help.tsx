import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image, Modal, TextInput } from "react-native";
import { useRouter } from "expo-router";
import * as Font from "expo-font";

export default function Help() {
  const router = useRouter();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [faqVisible, setFaqVisible] = useState(false);
  const [reportVisible, setReportVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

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
      <Text style={styles.header}>Help & Support</Text>
      <Text style={styles.description}>
        Need assistance? Choose an option below to learn more or get help.
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => setFaqVisible(true)}>
        <Text style={styles.buttonText}>FAQ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => setReportVisible(true)}>
        <Text style={styles.buttonText}>Report a Problem</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => setContactVisible(true)}>
        <Text style={styles.buttonText}>Contact Us</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/settings")} style={styles.backButton}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/271/271220.png" }}
          style={styles.backIcon}
        />
        <Text style={styles.backText}>Back to Settings</Text>
      </TouchableOpacity>

      <Modal visible={faqVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Frequently Asked Questions</Text>
            <Text style={styles.faqText}>Q: What is SkillEasy?</Text>
            <Text style={styles.faqAnswer}>A: SkillEasy is a learning platform for skill-based video lessons.</Text>
            <Text style={styles.faqText}>Q: How do I enroll in a course?</Text>
            <Text style={styles.faqAnswer}>A: Once available, you can browse and join video lessons directly from the home screen.</Text>
            <Text style={styles.faqText}>Q: How do I start learning?</Text>
            <Text style={styles.faqAnswer}>A: Simply select a video lesson and start watching to learn at your own pace.</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setFaqVisible(false)}>
              <Text style={styles.closeText}>CLOSE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={reportVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Report a Problem</Text>
            <TextInput
              style={styles.input}
              placeholder="Topic"
              placeholderTextColor="#BEB9D4"
              value={topic}
              onChangeText={setTopic}
            />
            <TextInput
              style={[styles.input, styles.messageInput]}
              placeholder="Message"
              placeholderTextColor="#BEB9D4"
              value={message}
              onChangeText={setMessage}
              multiline
            />
            <TouchableOpacity style={styles.sendButton}>
              <Text style={styles.sendText}>SEND</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeButton} onPress={() => setReportVisible(false)}>
              <Text style={styles.closeText}>CLOSE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={contactVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Contact Us</Text>
            <Text style={styles.contactText}>📞 +63 000 000 0000</Text>
            <Text style={styles.contactSub}>Our support team is available 24/7.</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setContactVisible(false)}>
              <Text style={styles.closeText}>CLOSE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    marginBottom: 15,
  },
  description: {
    fontFamily: "Jersey25",
    fontSize: 20,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    width: "80%",
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginBottom: 25,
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
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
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
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#FFFFFF",
    width: "85%",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
  },
  modalTitle: {
    fontFamily: "Jersey25",
    fontSize: 28,
    color: "#000000",
    marginBottom: 15,
  },
  faqText: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#000000",
    marginTop: 10,
  },
  faqAnswer: {
    fontFamily: "Jersey25",
    fontSize: 16,
    color: "#362181",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#EFEAFB",
    width: "100%",
    height: 50,
    borderRadius: 10,
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#000000",
    paddingHorizontal: 15,
    marginTop: 10,
  },
  messageInput: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: 15,
  },
  sendButton: {
    backgroundColor: "#362181",
    borderRadius: 10,
    width: 140,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  sendText: {
    fontFamily: "Jersey25",
    fontSize: 20,
    color: "#FFFFFF",
  },
  closeButton: {
    marginTop: 20,
  },
  closeText: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#362181",
  },
  contactText: {
    fontFamily: "Jersey25",
    fontSize: 22,
    color: "#000000",
    marginBottom: 10,
  },
  contactSub: {
    fontFamily: "Jersey25",
    fontSize: 18,
    color: "#362181",
  },
});