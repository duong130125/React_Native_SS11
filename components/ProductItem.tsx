import { FontAwesome6, Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

function formatCurrency(value: number) {
  try {
    return value.toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND",
    });
  } catch {
    return `${value} VND`;
  }
}

function getStatusMeta(status?: string) {
  switch (status) {
    case "active":
      return { label: "đang bán", bg: "#DCFCE7", color: "#16A34A" };
    case "stopped":
      return { label: "ngừng bán", bg: "#FEE2E2", color: "#DC2626" };
    default:
      return { label: "chưa bán", bg: "#E5E7EB", color: "#6B7280" };
  }
}

export default function ProductItem({
  product,
  onPress,
  onDelete,
  onEdit,
}: any) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.item}>
      <View style={styles.left}>
        <Text style={styles.name}>{product.name}</Text>
        <View style={styles.row}>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: getStatusMeta(product.status).bg,
                borderColor: getStatusMeta(product.status).color,
              },
            ]}
          >
            <Text
              style={{
                color: getStatusMeta(product.status).color,
                fontSize: 12,
              }}
            >
              {getStatusMeta(product.status).label}
            </Text>
          </View>
        </View>
        <Text>Giá: {formatCurrency(product.price)}</Text>
        <Text>Số lượng: {product.quantity}</Text>
      </View>
      <View style={styles.actions}>
        <FontAwesome6
          name="edit"
          size={22}
          color="#e4d20dff"
          onPress={onEdit}
          style={{ marginRight: 14 }}
        />
        <Ionicons name="trash" size={22} color="red" onPress={onDelete} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 1,
    marginBottom: 10,
  },
  left: { flex: 1 },
  name: { fontWeight: "700", marginBottom: 4 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 2,
    alignSelf: "flex-start",
  },
  actions: { flexDirection: "row", alignItems: "center" },
});
