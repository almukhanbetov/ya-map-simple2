import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import OrderPanel from "../components/OrderPanel";
import YandexMap, { MapPoint } from "../components/YandexMap";

export default function HomeScreen() {
  const [fromPoint, setFromPoint] = useState<MapPoint | null>(null);
  const [toPoint, setToPoint] = useState<MapPoint | null>(null);

  const center = {
    lat: 43.238949,
    lon: 76.889709,
  };

  const price = fromPoint && toPoint ? 1200 : 0;

  function handleMapPress(coords: { lat: number; lon: number }) {
    if (!fromPoint) {
      setFromPoint({
        lat: coords.lat,
        lon: coords.lon,
        title: "Откуда",
        color: "green",
      });

      return;
    }

    if (!toPoint) {
      setToPoint({
        lat: coords.lat,
        lon: coords.lon,
        title: "Куда",
        color: "red",
      });

      return;
    }

    setFromPoint({
      lat: coords.lat,
      lon: coords.lon,
      title: "Откуда",
      color: "green",
    });

    setToPoint(null);
  }

  function handleOrderPress() {
    if (!fromPoint || !toPoint) {
      Alert.alert("Ошибка", "Выберите откуда и куда");
      return;
    }

    Alert.alert(
      "Заказ создан",
      `Откуда: ${fromPoint.lat.toFixed(5)}, ${fromPoint.lon.toFixed(5)}

Куда: ${toPoint.lat.toFixed(5)}, ${toPoint.lon.toFixed(5)}

Цена: ${price} ₸`
    );
  }

  return (
    <View style={styles.container}>
      <YandexMap
        apiKey="ad5d3527-e3ab-4c16-b74f-ff4ff1663146"
        center={center}
        fromPoint={fromPoint}
        toPoint={toPoint}
        zoom={13}
        onMapPress={handleMapPress}
      />

      <OrderPanel
        fromPoint={fromPoint}
        toPoint={toPoint}
        price={price}
        onOrderPress={handleOrderPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
});