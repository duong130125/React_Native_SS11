import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Header } from "../components/Header";

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const handleBrowseProducts = () => {
    navigation.navigate("ProductList");
  };

  const handleCartPress = () => {
    navigation.navigate("Cart");
  };

  return (
    <View style={styles.container}>
      <Header title="Home" onCartPress={handleCartPress} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome to Mini Shop!</Text>
          <Text style={styles.welcomeSubtitle}>
            Find the best products here
          </Text>
        </View>

        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
            }}
            style={styles.welcomeImage}
            resizeMode="cover"
          />
        </View>

        <TouchableOpacity
          style={styles.browseButton}
          onPress={handleBrowseProducts}
        >
          <Text style={styles.browseButtonText}>Browse All Products</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  welcomeSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  imageContainer: {
    marginBottom: 30,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  welcomeImage: {
    width: "100%",
    height: 200,
  },
  browseButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  browseButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
