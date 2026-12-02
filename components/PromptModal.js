import { useEffect, useRef } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Text,
  TextInput,
  TouchableHighlight,
  View,
} from "react-native";
import {
  COLOR_BUTTON_PRESSED,
  COLOR_TEXT_SECONDARY,
} from "../constants/colors";
import modalStyles from "../styles/modalStyles";

const PromptModal = ({
  title = "Изменить свойство",
  visible,
  value,
  onChangeValue,
  onClose,
  onSubmit,
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      if (visible) {
        inputRef.current?.blur();
      }
    });

    return () => {
      hideSubscription.remove();
    };
  }, [visible]);

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
      onShow={() => {
        inputRef.current?.focus();
      }}
    >
      <KeyboardAvoidingView behavior="padding" style={modalStyles.centeredView}>
        <View style={modalStyles.modalView}>
          <Text style={modalStyles.modalTextTitle}>{title}</Text>
          <View style={modalStyles.modalTextBlock}>
            <TextInput
              ref={inputRef}
              style={modalStyles.modalTextInput}
              placeholder="Новое значение"
              placeholderTextColor={COLOR_TEXT_SECONDARY}
              onChangeText={onChangeValue}
              value={value == null ? "" : String(value)}
              returnKeyType="done"
              submitBehavior="submit"
              onSubmitEditing={() => {
                if (String(value ?? "").trim() === "") return;

                onSubmit();
                Keyboard.dismiss();
              }}
            />
          </View>
          <View style={modalStyles.modalButtonBlock}>
            <TouchableHighlight
              underlayColor={COLOR_BUTTON_PRESSED}
              style={modalStyles.modalButton}
              onPress={onClose}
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
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default PromptModal;
