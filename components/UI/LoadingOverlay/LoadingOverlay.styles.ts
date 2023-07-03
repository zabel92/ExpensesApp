import { StyleSheet } from "react-native";
import { GlobalStyles } from "../../../constants/styles";

export const useStyles = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
      backgroundColor: GlobalStyles.colors.primary700,
    },
  });
  return {
    styles,
  };
};
