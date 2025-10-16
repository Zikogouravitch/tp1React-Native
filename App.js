import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("./assets/download.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <View>
          <Text style={styles.schoolName}>Student Card App</Text>
          <Text style={styles.schoolName}>EMSI CENTRE</Text>
        </View>
      </View>

      <View style={styles.info}>
        <View style={styles.details}>
          <Text style={styles.label}>Nom : </Text>
          <Text style={styles.value}>TENSAOUI</Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.label}>Prénom : </Text>
          <Text style={styles.value}>ALI</Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.label}>Année universitaire : </Text>
          <Text style={styles.value}>2025 / 2026</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
    marginRight: 10,
  },
  schoolName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    letterSpacing: 1,
  },
  info: {
    gap: 8,
    marginTop:0,
  },
  details: {
    flexDirection: "row",
  },
  label: {
    fontSize: 15,
    color: "#666666",
    fontWeight: "500",
  },
  value: {
    fontSize: 17,
    color: "#0066cc",
    fontWeight: "bold",
  },
});