import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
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

export default function ProductDetailScreen() {
  const { id, mode } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [status, setStatus] = useState("draft");

  useEffect(() => {
    (async () => {
      const data = await getProducts();
      const found = data.find((p: any) => p.id === id);
      if (found) {
        setProduct(found);
        setName(found.name);
        setPrice(found.price.toString());
        setQuantity(found.quantity.toString());
        setStatus(found.status || "draft");
      }
    })();
  }, []);

  const handleUpdate = async () => {
    if (!product) return;
    if (!name.trim()) return Alert.alert("Lỗi", "Tên không được để trống");
    const priceNum = parseFloat(price);
    const qtyNum = parseInt(quantity);
    if (isNaN(priceNum) || priceNum <= 0)
      return Alert.alert("Lỗi", "Giá phải là số > 0");
    if (isNaN(qtyNum) || qtyNum <= 0)
      return Alert.alert("Lỗi", "Số lượng phải là số > 0");

    const data = await getProducts();
    if (
      data.some(
        (p: any) => p.name.toLowerCase() === name.toLowerCase() && p.id !== id
      )
    )
      return Alert.alert("Lỗi", "Tên sản phẩm đã tồn tại");

    const updated = data.map((p: any) =>
      p.id === id
        ? { ...p, name, price: priceNum, quantity: qtyNum, status }
        : p
    );

    await saveProducts(updated);
    Alert.alert("Thành công", "Cập nhật thành công");
    router.back();
  };

  if (!product)
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy sản phẩm</Text>
      </View>
    );

  const isEdit = mode === "edit";

  if (!isEdit) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: "Chi tiết Sản phẩm" }} />
        <Text style={{ color: "#6b7280", marginBottom: 8 }}>Mã sản phẩm:</Text>
        <Text>{id}</Text>

        <Text style={{ color: "#6b7280", marginTop: 16, marginBottom: 6 }}>
          Tên sản phẩm:
        </Text>
        <Text style={{ fontWeight: "700", fontSize: 18 }}>{name}</Text>

        <Text style={{ color: "#6b7280", marginTop: 16, marginBottom: 6 }}>
          Giá:
        </Text>
        <Text>
          {Number(price).toLocaleString("vi-VN", {
            style: "currency",
            currency: "VND",
          })}
        </Text>

        <Text style={{ color: "#6b7280", marginTop: 16, marginBottom: 6 }}>
          Số lượng:
        </Text>
        <Text>{quantity}</Text>

        <Text style={{ color: "#6b7280", marginTop: 16, marginBottom: 6 }}>
          Trạng thái:
        </Text>
        <Text>
          {status === "active"
            ? "Đang bán"
            : status === "stopped"
            ? "Ngừng bán"
            : "Chưa bán"}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Chỉnh sửa Sản phẩm" }} />

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Tên sản phẩm"
      />
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        placeholder="Giá"
      />
      <TextInput
        style={styles.input}
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
        placeholder="Số lượng"
      />

      <Text style={styles.label}>Trạng thái</Text>
      <View style={{ flexDirection: "row", gap: 8, marginBottom: 12 }}>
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

      <Button title="Cập nhật" onPress={handleUpdate} />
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
