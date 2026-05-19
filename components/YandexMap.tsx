import React, { useMemo } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

export type MapPoint = {
  lat: number;
  lon: number;
  title: string;
  color?: "green" | "red";
};

type Props = {
  apiKey: string;
  center: {
    lat: number;
    lon: number;
  };
  fromPoint?: MapPoint | null;
  toPoint?: MapPoint | null;
  zoom?: number;
  onMapPress?: (coords: { lat: number; lon: number }) => void;
};

export default function YandexMap({
  apiKey,
  center,
  fromPoint,
  toPoint,
  zoom = 13,
  onMapPress,
}: Props) {
  const html = useMemo(() => {
    const fromJson = JSON.stringify(fromPoint);
    const toJson = JSON.stringify(toPoint);

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0">

          <style>
            html, body, #map {
              width: 100%;
              height: 100%;
              margin: 0;
              padding: 0;
            }
          </style>

          <script src="https://api-maps.yandex.ru/2.1/?apikey=${apiKey}&lang=ru_RU"></script>
        </head>

        <body>
          <div id="map"></div>

          <script>
            const fromPoint = ${fromJson};
            const toPoint = ${toJson};

            function sendToReactNative(data) {
              if (window.ReactNativeWebView) {
                window.ReactNativeWebView.postMessage(JSON.stringify(data));
              } else {
                window.parent.postMessage(JSON.stringify(data), "*");
              }
            }

            ymaps.ready(function () {
              var map = new ymaps.Map("map", {
                center: [${center.lat}, ${center.lon}],
                zoom: ${zoom},
                controls: ["zoomControl"]
              });

              function addMarker(point, preset) {
                if (!point) return;

                var marker = new ymaps.Placemark(
                  [point.lat, point.lon],
                  {
                    balloonContent: point.title,
                    hintContent: point.title
                  },
                  {
                    preset: preset
                  }
                );

                map.geoObjects.add(marker);
              }

              addMarker(fromPoint, "islands#greenIcon");
              addMarker(toPoint, "islands#redIcon");

              if (fromPoint && toPoint) {
                var routeLine = new ymaps.Polyline(
                  [
                    [fromPoint.lat, fromPoint.lon],
                    [toPoint.lat, toPoint.lon]
                  ],
                  {},
                  {
                    strokeColor: "#facc15",
                    strokeWidth: 5,
                    strokeOpacity: 0.9
                  }
                );

                map.geoObjects.add(routeLine);
              }

              map.events.add("click", function (e) {
                var coords = e.get("coords");

                sendToReactNative({
                  type: "map_press",
                  lat: coords[0],
                  lon: coords[1]
                });
              });
            });
          </script>
        </body>
      </html>
    `;
  }, [apiKey, center.lat, center.lon, zoom, fromPoint, toPoint]);

  function handleMessage(event: any) {
    try {
      const data = JSON.parse(event.nativeEvent.data);

      if (data.type === "map_press") {
        onMapPress?.({
          lat: data.lat,
          lon: data.lon,
        });
      }
    } catch (error) {
      console.log("Map message error:", error);
    }
  }

  if (Platform.OS === "web") {
    return (
      <iframe
        srcDoc={html}
        style={{
          width: "100%",
          height: "100%",
          border: "0",
        }}
      />
    ) as any;
  }

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={["*"]}
        source={{ html }}
        javaScriptEnabled
        domStorageEnabled
        onMessage={handleMessage}
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});