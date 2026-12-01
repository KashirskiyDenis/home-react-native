import { StyleSheet } from "react-native";
import {
  COLOR_ACCENT,
  COLOR_BUTTON_PRESSED,
  COLOR_TEXT_PRIMARY,
  COLOR_TEXT_SECONDARY,
} from "../constants/colors";

const commonStyles = StyleSheet.create({
  container: {
    paddingTop: 8,
  },
  listItem: {
    paddingHorizontal: 16,
    height: 48,
    borderBottomWidth: 1,
    borderColor: COLOR_BUTTON_PRESSED,
    justifyContent: "center",
  },
  listItemWithoutBorder: {
    paddingHorizontal: 16,
    height: 48,
    justifyContent: "center",
  },
  listItemFlexRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  listItemSubheaders: {
    fontSize: 16,
    color: COLOR_TEXT_SECONDARY,
  },
  listItemText: {
    fontSize: 16,
    color: COLOR_TEXT_PRIMARY,
  },
  symbols: {
    fontSize: 24,
    fontWeight: "600",
    paddingRight: 3,
    color: COLOR_ACCENT,
  },
  textBold: {
    fontWeight: "600",
  },
  textSecondary: {
    color: COLOR_TEXT_SECONDARY,
  },
  blockBTopShadow: {
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 2,
        blurRadius: 4,
        spreadDistance: 2,
        color: "rgba(0, 0, 0, 0.12)",
      },
    ],
  },
  blockBottomShadow: {
    boxShadow: [
      {
        offsetX: 0,
        offsetY: -2,
        blurRadius: 4,
        spreadDistance: 2,
        color: "rgba(0, 0, 0, 0.12)",
      },
    ],
  },
});

export default commonStyles;
