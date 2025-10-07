import { Stack, useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ConfirmModal from "../../../components/ConfirmModal";
import ProductItem from "../../../components/ProductItem";
import { getProducts, saveProducts } from "../../../utils/storage";

export default function ProductListScreen() {
  const [products, setProducts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const router = useRouter();

  const loadData = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
      return () => {};
    }, [])
  );

  const handleDelete = async () => {
    const updated = products.filter((p: any) => p.id !== selectedId);
    setProducts(updated);
    await saveProducts(updated);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductItem
            product={item}
            onPress={() => router.push(`/(tabs)/products/${item.id}`)}
            onDelete={() => {
              setSelectedId(item.id);
              setModalVisible(true);
            }}
            onEdit={() =>
              router.push({
                pathname: "/(tabs)/products/[id]",
                params: { id: item.id, mode: "edit" },
              })
            }
          />
        )}
        ListEmptyComponent={() => (
          <View style={{ flex: 1, alignItems: "center", marginTop: 24 }}>
            <Text>Chưa có sản phẩm nào.</Text>
          </View>
        )}
      />

      <ConfirmModal
        visible={modalVisible}
        onConfirm={handleDelete}
        onCancel={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
