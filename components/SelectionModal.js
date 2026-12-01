import { useState } from "react";
import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  TouchableHighlight,
  View,
} from "react-native";
import { COLOR_BUTTON_PRESSED } from "../constants/colors";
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
  const [showTopBorder, setShowTopBorder] = useState(false);
  const [showBottomBorder, setShowBottomBorder] = useState(false);

  const handleScroll = (event) => {
    const { layoutMeasurement, contentSize, contentOffset } = event.nativeEvent;
    const atTop = contentOffset.y > 0;
    const atBottom =
      contentSize.height - layoutMeasurement.height > contentOffset.y;

    setShowTopBorder(atTop);
    setShowBottomBorder(atBottom);
  };

  const closeModal = () => {
    setShowBottomBorder(false);
    setShowTopBorder(false);
    onClose();
  };

  let renderItem = () =>
    data.map((item) => {
      return (
        <TouchableOpacity
          onPress={() => {
            onChangeValue(item.value);
          }}
          key={item.value}
          style={commonStyles.listItemWithoutBorder}
        >
          <Text
            style={[
              commonStyles.listItemText,
              item.value === value ? commonStyles.textBold : null,
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      );
    });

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
            <Text
              style={[
                modalStyles.modalTextTitle,
                showBottomBorder ? commonStyles.modalScrollBorderBottom : null,
              ]}
            >
              {title}
            </Text>
            <View style={[modalStyles.modalScrollBlock]}>
              <ScrollView onScroll={handleScroll}>{renderItem()}</ScrollView>
            </View>
            <View
              style={[
                modalStyles.modalButtonBlock,
                showTopBorder ? commonStyles.modalScrollBorderTop : null,
              ]}
            >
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

export default SelectionModal;
