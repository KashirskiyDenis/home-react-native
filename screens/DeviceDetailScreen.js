import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ENDPOINTS, ABORT_TIMEOUT_MS } from "../constants/api";
import { COLOR_STATE_ONLINE, COLOR_STATE_OFFLINE } from "../constants/colors";
import { DEVICE_PROPERTY_LABELS } from "../constants/labels";
import WaterValveController from "../components/devices/WaterValveController";
import Thermostat from "../components/devices/Thermostat";
import ValueRow from "../components/ValueRow";
import PromptModal from "../components/PromptModal";
import SelectionModal from "../components/SelectionModal";
import SliderModal from "../components/SliderModal";
import commonStyles from "../styles/commonStyles";
import { apiRequest, handleError } from "../utils/utils";

const DeviceDetailScreen = ({ navigation, route }) => {
  const device = route.params?.device;
  const deviceId = device?.id;

  const [currentModalValue, setCurrentModalValue] = useState(null);
  const [titleModal, setTitleModal] = useState(null);
  const [editingProperty, setEditingProperty] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const [properties, setProperties] = useState([]);

  const isSelection = editingProperty?.type === "enum";
  const isSlider =
    editingProperty?.type === "value" && !!editingProperty?.values?.step;
  const isPrompt = editingProperty?.type === "value" && !isSlider;

  const [sliderData, setSliderData] = useState(null);

  const controllerRef = useRef(null);
  const isMountedRef = useRef(true);

  const selectionData = useMemo(
    () =>
      (editingProperty?.values?.range ?? []).map((item) => ({
        label: item,
        value: item,
      })),
    [editingProperty],
  );

  useEffect(() => {
    setTitleModal(DEVICE_PROPERTY_LABELS[editingProperty?.code] ?? "");

    if (editingProperty?.values) {
      setSliderData(
        editingProperty?.values?.step ? editingProperty.values : null,
      );
    }
  }, [editingProperty]);

  const fetchDeviceProperties = useCallback(async () => {
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;
    let isTimeout = false;

    const timeoutId = setTimeout(() => {
      isTimeout = true;
      controller.abort();
    }, ABORT_TIMEOUT_MS);

    if (isMountedRef.current) setRefreshing(true);

    try {
      const response = await apiRequest({
        endpoint: ENDPOINTS.deviceProperties,
        body: {
          deviceId: deviceId,
        },
        signal: controller.signal,
        method: "POST",
      });
      response.forEach((prop) => {
        if (prop.code === "temp_current") {
          prop.values = {
            scale: 1,
          };
        }
        if (prop.code === "Temp_dif") {
          prop.values = {
            max: 6,
            min: 1,
            scale: 0,
            step: 1,
          };
        }
      });
      setProperties(response);
    } catch (error) {
      handleError(error, isTimeout);
    } finally {
      clearTimeout(timeoutId);
      if (isMountedRef.current && controllerRef.current === controller) {
        setRefreshing(false);
      }
    }
  }, [deviceId]);

  const updateDeviceProperty = async (propertyCode, newValue, oldValue) => {
    updateProperty(propertyCode, newValue);

    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;
    let isTimeout = false;

    const timeoutId = setTimeout(() => {
      isTimeout = true;
      controller.abort();
    }, ABORT_TIMEOUT_MS);

    if (isMountedRef.current) setRefreshing(true);

    try {
      await apiRequest({
        endpoint: ENDPOINTS.deviceSetProperty,
        body: {
          deviceId,
          code: propertyCode,
          value: newValue,
        },
        signal: controller.signal,
        method: "POST",
      });
    } catch (error) {
      setRefreshing(false);
      updateProperty(propertyCode, oldValue);
      handleError(error, isTimeout);
    } finally {
      clearTimeout(timeoutId);
      if (isMountedRef.current && controllerRef.current === controller) {
        setRefreshing(false);
      }
    }
  };

  const updateProperty = (code, value) => {
    setProperties((properties) =>
      properties.map((property) => {
        return property.code === code
          ? { ...property, value: value }
          : property;
      }),
    );
  };

  const openModal = useCallback((property) => {
    setEditingProperty(property);
    setCurrentModalValue(property.value);
  }, []);

  const closeModal = useCallback(() => {
    setEditingProperty(null);
    setCurrentModalValue(null);
  }, []);

  const submitModal = async () => {
    closeModal();
    await updateDeviceProperty(
      editingProperty.code,
      currentModalValue,
      editingProperty.value,
    );
  };

  const onJournalPress = (journal) => {
    navigation.navigate("Journal", { journal: journal });
  };

  const onSensorPress = (map) => {
    navigation.navigate("Sensors", { sensors: [...map] });
  };

  useEffect(() => {
    isMountedRef.current = true;

    fetchDeviceProperties();
    return () => {
      isMountedRef.current = false;
      controllerRef.current?.abort();
    };
  }, [fetchDeviceProperties]);

  return (
    <>
      <PromptModal
        title={titleModal}
        visible={isPrompt}
        onClose={closeModal}
        value={currentModalValue}
        onChangeValue={setCurrentModalValue}
        onSubmit={submitModal}
      />
      <SelectionModal
        title={titleModal}
        visible={isSelection}
        onClose={closeModal}
        value={currentModalValue}
        data={selectionData}
        onChangeValue={setCurrentModalValue}
        onSubmit={submitModal}
      />
      <SliderModal
        title={titleModal}
        visible={isSlider}
        onClose={closeModal}
        value={currentModalValue}
        data={sliderData}
        onChangeValue={setCurrentModalValue}
        onSubmit={submitModal}
      />
      <ScrollView
        style={commonStyles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={fetchDeviceProperties}
          />
        }
      >
        <View style={commonStyles.listItem}>
          <Text style={[commonStyles.listItemSubheaders]}>
            Общая информация
          </Text>
        </View>
        <ValueRow label={"Название"} value={device.name} />
        <ValueRow label={"Название продукта"} value={device.product_name} />
        <ValueRow
          label={"Интернет статус"}
          value={device.online ? "Online" : "Offline"}
          valueStyle={[
            commonStyles.textBold,
            device.online ? styles.stateOnline : styles.stateOffline,
          ]}
        />
        <ValueRow label={"Категория"} value={device.category_title} />
        <View style={commonStyles.listItem}>
          <Text style={[commonStyles.listItemSubheaders]}>Свойства</Text>
        </View>
        {device.category === "wk" && (
          <Thermostat
            properties={properties}
            onPropertyChange={updateDeviceProperty}
            onEditPress={openModal}
          />
        )}
        {device.category === "sfkzq" && (
          <WaterValveController
            properties={properties}
            onPropertyChange={updateDeviceProperty}
            onEditPress={openModal}
            onSensorPress={onSensorPress}
            onJournalPress={onJournalPress}
          />
        )}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  stateOnline: {
    color: COLOR_STATE_ONLINE,
  },
  stateOffline: {
    color: COLOR_STATE_OFFLINE,
  },
});

export default DeviceDetailScreen;
