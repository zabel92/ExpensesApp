import { StyleSheet } from "react-native";
import { GlobalStyles } from "../../constants/styles";

export const useStyles = () => {
  const styles = StyleSheet.create({
    inputContainer: {
      marginHorizontal: 4,
      marginVertical: 12,
    },
    label: {
      fontSize: 12,
      color: GlobalStyles.colors.primary100,
      marginBottom: 4,
    },
    input: {
      padding: 6,
      borderRadius: 6,
      fontSize: 18,
      color: GlobalStyles.colors.primary700,
      backgroundColor: GlobalStyles.colors.primary100,
    },
    inputMultiline: {
      minHeight: 100,
      textAlignVertical: "top",
    },
    invalidLabel: {
      color: GlobalStyles.colors.error500,
    },
    invalidInput: {
      backgroundColor: GlobalStyles.colors.error50,
    },
  });
  return {
    styles,
  };
};
