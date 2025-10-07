import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { getProducts, saveProducts } from "../../../utils/storage";

export default function AddProductScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [status, setStatus] = useState("draft");

  const handleSave = async () => {
    if (!name.trim()) return Alert.alert("Lỗi", "Tên không được để trống");
    const priceNum = parseFloat(price);
    const qtyNum = parseInt(quantity);
    if (isNaN(priceNum) || priceNum <= 0)
      return Alert.alert("Lỗi", "Giá phải là số > 0");
    if (isNaN(qtyNum) || qtyNum <= 0)
      return Alert.alert("Lỗi", "Số lượng phải là số > 0");

    const products = await getProducts();
    if (products.some((p: any) => p.name.toLowerCase() === name.toLowerCase()))
      return Alert.alert("Lỗi", "Tên sản phẩm đã tồn tại");

    const newProduct = {
      id: Date.now().toString(),
      name,
      price: priceNum,
      quantity: qtyNum,
      status,
    };
    const updated = [...products, newProduct];
    await saveProducts(updated);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Thêm mới Sản phẩm" }} />

      <TextInput
        style={styles.input}
        placeholder="Tên sản phẩm"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Giá"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        style={styles.input}
        placeholder="Số lượng"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      <Text style={styles.label}>Trạng thái</Text>
      <View style={styles.segment}>
        <SegmentItem
          label="Chưa bán"
          selected={status === "draft"}
          color="#6B7280"
          onPress={() => setStatus("draft")}
        />
        <SegmentItem
          label="Đang bán"
          selected={status === "active"}
          color="#16A34A"
          onPress={() => setStatus("active")}
        />
        <SegmentItem
          label="Ngừng bán"
          selected={status === "stopped"}
          color="#DC2626"
          onPress={() => setStatus("stopped")}
        />
      </View>

      <Button title="THÊM MỚI" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  label: { marginTop: 6, marginBottom: 6, fontWeight: "600" },
  segment: { flexDirection: "row", gap: 8, marginBottom: 12 },
});

function SegmentItem({ label, selected, onPress, color }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: selected ? 2 : 1,
        borderColor: color,
        backgroundColor: selected ? `${color}22` : "#fff",
      }}
    >
      <Text style={{ color }}>{label}</Text>
    </TouchableOpacity>
  );
}
