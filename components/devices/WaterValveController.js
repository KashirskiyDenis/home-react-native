import { View } from "react-native";
import BoolRow from "../BoolRow";
import ValueRow from "../ValueRow";
import { DEVICE_PROPERTY_LABELS } from "../../constants/labels";
import { PROPERTY_CONFIG } from "../../constants/propertyConfig";
import commonStyles from "../../styles/commonStyles";
import { parseSensors } from "../../utils/utils";

const WaterValveController = ({
  properties,
  onPropertyChange,
  onEditPress,
  onSensorPress,
  onJournalPress,
}) => {
  const actions = {
    journal: (property) => onJournalPress?.(property.value),
    sensors: () => onSensorPress?.(parseSensors(properties)),
  };

  return (
    <View>
      {properties.map((property) => {
        const config = PROPERTY_CONFIG.waterValveController[property.code];

        if (!config) return null;

        const label = DEVICE_PROPERTY_LABELS[property.code] ?? property.code;

        if (config.type === "value") {
          return (
            <ValueRow
              key={property.code}
              label={label}
              value={`${property.value} мин.`}
              valueStyle={commonStyles.textBold}
              {...(config.editable !== false && {
                accessory: "edit",
                onPress: () => onEditPress(property),
              })}
            />
          );
        }
        if (config.type === "navigate") {
          return (
            <ValueRow
              key={property.code}
              label={label}
              accessory="navigate"
              onPress={actions[property.code]}
            />
          );
        }
        if (config.type === "bool") {
          return (
            <BoolRow
              key={property.code}
              label={label}
              value={property.value}
              onValueChange={(newValue) => {
                onPropertyChange?.(property.code, newValue, !newValue);
              }}
            />
          );
        }
        return null;
      })}
    </View>
  );
};

export default WaterValveController;
