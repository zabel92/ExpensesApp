import { StyleSheet } from "react-native";
import { GlobalStyles } from "../../constants/styles";

export const useStyles = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 24,
      paddingBottom: 0,
      paddingTop: 24,
      backgroundColor: GlobalStyles.colors.primary700,
    },
    infoText: {
      color: "white",
      fontSize: 16,
      textAlign: "center",
      marginTop: 32,
    },
  });
  return {
    styles,
  };
};
