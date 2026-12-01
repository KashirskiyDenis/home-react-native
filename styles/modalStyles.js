import { StyleSheet } from "react-native";
import {
  COLOR_ACCENT,
  COLOR_BACKGROUND,
  COLOR_SCRIM,
  COLOR_TEXT_PRIMARY,
  COLOR_BUTTON_PRESSED,
} from "../constants/colors";

const modalStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLOR_SCRIM,
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  modalView: {
    width: "100%",
    backgroundColor: COLOR_BACKGROUND,
    borderRadius: 2,
    overflow: "hidden",
  },
  modalScrollBlock: {
    maxHeight: 224,
    paddingHorizontal: 8,
    flexShrink: 1,
  },
  modalTextBlock: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  modalTextTitle: {
    fontSize: 20,
    fontWeight: "500",
    color: COLOR_TEXT_PRIMARY,
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 20,
  },
  modalTextInput: {
    fontSize: 14,
    color: COLOR_TEXT_PRIMARY,
    paddingTop: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLOR_ACCENT,
  },
  modalTextMessage: {
    fontSize: 14,
    color: COLOR_TEXT_PRIMARY,
  },
  modalButtonBlock: {
    padding: 8,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
  modalButton: {
    alignItems: "center",
    justifyContent: "center",
    height: 36,
    paddingHorizontal: 8,
    minWidth: 64,
    borderRadius: 2,
  },
  modalButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: COLOR_ACCENT,
  },
  modalScrollBorderTop: {
    borderTopWidth: 1,
    borderTopColor: COLOR_BUTTON_PRESSED,
  },
  modalScrollBorderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: COLOR_BUTTON_PRESSED,
  },
});

export default modalStyles;
