import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Header } from "../components/Header";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { Product } from "../types";

interface ProductListScreenProps {
  navigation: any;
}

export const ProductListScreen: React.FC<ProductListScreenProps> = ({
  navigation,
}) => {
  const { addToCart } = useCart();

  const handleProductPress = (product: Product) => {
    navigation.navigate("ProductDetail", { productId: product.id });
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  const handleCartPress = () => {
    navigation.navigate("Cart");
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onPress={handleProductPress}
      onAddToCart={handleAddToCart}
    />
  );

  return (
    <View style={styles.container}>
      <Header
        title="Product List"
        showBackButton={true}
        onBackPress={handleBackPress}
        onCartPress={handleCartPress}
      />

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>All Products</Text>
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
  },
});
