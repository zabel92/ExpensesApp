import { GlobalStyles } from "./../../../constants/styles";
import { StyleSheet } from "react-native";

export const useStyles = () => {
  const styles = StyleSheet.create({
    button: {
      padding: 8,
      borderRadius: 4,
      backgroundColor: GlobalStyles.colors.primary500,
    },
    flat: {
      backgroundColor: "transparent",
    },
    pressed: {
      opacity: 0.75,
      backgroundColor: GlobalStyles.colors.primary100,
      borderRadius: 4,
    },
    buttonText: {
      color: "white",
      textAlign: "center",
    },
    flatText: {
      color: GlobalStyles.colors.primary200,
    },
  });
  return {
    styles,
  };
};
