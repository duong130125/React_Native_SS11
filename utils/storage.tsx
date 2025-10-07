import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@products_v1";

export async function getProducts() {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export async function saveProducts(products: any[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}
