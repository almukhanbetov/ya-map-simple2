import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { MapPoint } from "./YandexMap";

type Props = {
  fromPoint: MapPoint | null;
  toPoint: MapPoint | null;
  price: number;
  onOrderPress: () => void;
};

export default function OrderPanel({
  fromPoint,
  toPoint,
  price,
  onOrderPress,
}: Props) {
  return (
    <View style={styles.panel}>
      <Text style={styles.title}>Yandex Taxi Clone</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Откуда:</Text>
        <Text style={styles.value}>
          {fromPoint
            ? `${fromPoint.lat.toFixed(5)}, ${fromPoint.lon.toFixed(5)}`
            : "Нажмите на карту"}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Куда:</Text>
        <Text style={styles.value}>
          {toPoint
            ? `${toPoint.lat.toFixed(5)}, ${toPoint.lon.toFixed(5)}`
            : "Нажмите второй раз"}
        </Text>
      </View>

      <View style={styles.priceBox}>
        <Text style={styles.priceLabel}>Цена поездки</Text>
        <Text style={styles.price}>{price} ₸</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          (!fromPoint || !toPoint) && styles.buttonDisabled,
        ]}
        disabled={!fromPoint || !toPoint}
        onPress={onOrderPress}
      >
        <Text style={styles.buttonText}>Заказать</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: "#020617",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 14,
  },
  row: {
    marginBottom: 8,
  },
  label: {
    color: "#94a3b8",
    fontSize: 13,
  },
  value: {
    color: "white",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 2,
  },
  priceBox: {
    marginTop: 10,
    marginBottom: 14,
    backgroundColor: "#0f172a",
    borderRadius: 16,
    padding: 14,
  },
  priceLabel: {
    color: "#94a3b8",
    fontSize: 13,
  },
  price: {
    color: "#facc15",
    fontSize: 26,
    fontWeight: "900",
    marginTop: 4,
  },
  button: {
    backgroundColor: "#facc15",
    paddingVertical: 16,
    borderRadius: 18,
  },
  buttonDisabled: {
    backgroundColor: "#475569",
  },
  buttonText: {
    color: "#111827",
    textAlign: "center",
    fontSize: 17,
    fontWeight: "900",
  },
});