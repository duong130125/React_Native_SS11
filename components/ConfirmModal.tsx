import { Modal, View, Text, Button, StyleSheet } from "react-native";

export default function ConfirmModal({ visible, onConfirm, onCancel }: any) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={{ fontSize: 16, marginBottom: 10 }}>
            Bạn có chắc chắn muốn xóa sản phẩm này?
          </Text>
          <View style={styles.buttons}>
            <Button title="Hủy" onPress={onCancel} />
            <Button title="Xóa" color="red" onPress={onConfirm} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
});
