import { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  TouchableHighlight,
  View,
} from "react-native";
import Slider from "@react-native-community/slider";
import { COLOR_ACCENT, COLOR_BUTTON_PRESSED } from "../constants/colors";
import modalStyles from "../styles/modalStyles";
import commonStyles from "../styles/commonStyles";

const SelectionModal = ({
  title = "Изменить свойство",
  visible,
  value,
  data,
  onChangeValue,
  onClose,
  onSubmit,
}) => {
  const closeModal = () => {
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={closeModal}
    >
      <TouchableOpacity onPress={closeModal} style={modalStyles.centeredView}>
        <TouchableWithoutFeedback>
          <View style={modalStyles.modalView}>
            <Text style={modalStyles.modalTextTitle}>{title}</Text>
            <View style={[modalStyles.modalTextBlock]}>
              <View style={styles.flexRow}>
                <View>
                  <Text
                    style={commonStyles.textSecondary}
                  >{`${data?.min / 10 ** data?.scale}°C`}</Text>
                </View>
                <View>
                  <Text
                    style={commonStyles.textBold}
                  >{`${(value / 10 ** data?.scale).toFixed(1)}°C`}</Text>
                </View>
                <View>
                  <Text
                    style={commonStyles.textSecondary}
                  >{`${data?.max / 10 ** data?.scale}°C`}</Text>
                </View>
              </View>
              <Slider
                step={data?.step}
                value={value}
                minimumValue={data?.min}
                maximumValue={data?.max}
                onValueChange={onChangeValue}
                thumbSize={15}
                thumbTintColor={COLOR_ACCENT}
                style={{ width: "100%" }}
              />
            </View>
            <View style={modalStyles.modalButtonBlock}>
              <TouchableHighlight
                underlayColor={COLOR_BUTTON_PRESSED}
                style={modalStyles.modalButton}
                onPress={closeModal}
              >
                <Text style={modalStyles.modalButtonText}>ОТМЕНА</Text>
              </TouchableHighlight>
              <TouchableHighlight
                underlayColor={COLOR_BUTTON_PRESSED}
                style={modalStyles.modalButton}
                onPress={onSubmit}
              >
                <Text style={modalStyles.modalButtonText}>ИЗМЕНИТЬ</Text>
              </TouchableHighlight>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  textCenter: {
    textAlign: "center",
  },
  textRight: {
    textAlign: "right",
  },
});

export default SelectionModal;
