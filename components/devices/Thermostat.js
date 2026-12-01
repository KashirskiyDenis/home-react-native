import { View } from "react-native";
import BoolRow from "../BoolRow";
import ValueRow from "../ValueRow";
import { DEVICE_PROPERTY_LABELS } from "../../constants/labels";
import { PROPERTY_CONFIG } from "../../constants/propertyConfig";
import commonStyles from "../../styles/commonStyles";

const Thermostat = ({ properties, onPropertyChange, onEditPress }) => {
  return (
    <View>
      {properties.map((property) => {
        const config = PROPERTY_CONFIG.thermostat[property.code];

        if (!config) return null;

        const label = DEVICE_PROPERTY_LABELS[property.code] ?? property.code;

        if (config.type === "value") {
          return (
            <ValueRow
              key={property.code}
              label={label}
              value={config.format(property.value, property.values?.scale)}
              valueStyle={commonStyles.textBold}
              {...(config.editable !== false && {
                accessory: "edit",
                onPress: () => onEditPress(property),
              })}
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

export default Thermostat;
