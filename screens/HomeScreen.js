import { useCallback, useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ENDPOINTS } from "../constants/api";
import commonStyles from "../styles/commonStyles";
import { useRequest } from "../hooks/useRequest";

const HomeScreen = ({ navigation }) => {
  const [devices, setDevices] = useState([]);
  const { runRequest, refreshing } = useRequest();

  const fetchDevices = useCallback(
    () =>
      runRequest({
        endpoint: ENDPOINTS.deviceList,
        method: "GET",
        onSuccess: setDevices,
      }),
    [runRequest],
  );

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  return (
    <View style={commonStyles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchDevices} />
        }
      >
        {devices.map((device) => {
          return (
            <TouchableOpacity
              key={device.id}
              onPress={() =>
                navigation.navigate("DeviceDetail", {
                  device,
                })
              }
              style={commonStyles.listItem}
            >
              <Text style={commonStyles.listItemText}>{device.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
