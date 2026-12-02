import { useCallback, useEffect, useMemo, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ENDPOINTS } from "../constants/api";
import { COLOR_STATE_ONLINE, COLOR_STATE_OFFLINE } from "../constants/colors";
import { DEVICE_PROPERTY_LABELS } from "../constants/labels";
import WaterValveController from "../components/devices/WaterValveController";
import Thermostat from "../components/devices/Thermostat";
import ValueRow from "../components/ValueRow";
import PromptModal from "../components/PromptModal";
import SelectionModal from "../components/SelectionModal";
import SliderModal from "../components/SliderModal";
import commonStyles from "../styles/commonStyles";
import { normalizedProperties } from "../utils/utils";
import { useRequest } from "../hooks/useRequest";

const DeviceDetailScreen = ({ navigation, route }) => {
  const device = route.params?.device;
  const deviceId = device?.id;

  const [currentModalValue, setCurrentModalValue] = useState(null);
  const [modalTitle, setModalTitle] = useState(null);
  const [editingProperty, setEditingProperty] = useState(null);

  const [properties, setProperties] = useState([]);

  const isSelection = editingProperty?.type === "enum";
  const isSlider =
    editingProperty?.type === "value" && !!editingProperty?.values?.step;
  const isPrompt = editingProperty?.type === "value" && !isSlider;

  const [sliderData, setSliderData] = useState(null);
  const { runRequest, refreshing } = useRequest();

  const selectionData = useMemo(
    () =>
      (editingProperty?.values?.range ?? []).map((item) => ({
        label: item,
        value: item,
      })),
    [editingProperty],
  );

  useEffect(() => {
    setModalTitle(DEVICE_PROPERTY_LABELS[editingProperty?.code] ?? "");

    if (editingProperty?.values) {
      setSliderData(
        editingProperty?.values?.step ? editingProperty.values : null,
      );
    }
  }, [editingProperty]);

  useEffect(() => {
    fetchDeviceProperties();
  }, [fetchDeviceProperties]);

  const fetchDeviceProperties = useCallback(
    () =>
      runRequest({
        endpoint: ENDPOINTS.deviceProperties,
        body: { deviceId },
        onSuccess: (response) => setProperties(normalizedProperties(response)),
      }),
    [deviceId, runRequest],
  );

  const updateDeviceProperty = (propertyCode, newValue, oldValue) => {
    updateProperty(propertyCode, newValue);

    return runRequest({
      endpoint: ENDPOINTS.deviceSetProperty,
      body: { deviceId, code: propertyCode, value: newValue },
      onError: () => updateProperty(propertyCode, oldValue),
    });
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

  return (
    <>
      <PromptModal
        title={modalTitle}
        visible={isPrompt}
        onClose={closeModal}
        value={currentModalValue}
        onChangeValue={setCurrentModalValue}
        onSubmit={submitModal}
      />
      <SelectionModal
        title={modalTitle}
        visible={isSelection}
        onClose={closeModal}
        value={currentModalValue}
        data={selectionData}
        onChangeValue={setCurrentModalValue}
        onSubmit={submitModal}
      />
      <SliderModal
        title={modalTitle}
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
          <Text style={commonStyles.listItemSubheader}>Общая информация</Text>
        </View>
        <ValueRow label="Название" value={device?.name} />
        <ValueRow label="Название продукта" value={device?.product_name} />
        <ValueRow
          label="Интернет статус"
          value={device.online ? "Online" : "Offline"}
          valueStyle={[
            commonStyles.textBold,
            device.online ? styles.stateOnline : styles.stateOffline,
          ]}
        />
        <ValueRow label="Категория" value={device.category_title} />
        <View style={commonStyles.listItem}>
          <Text style={commonStyles.listItemSubheader}>Свойства</Text>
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
