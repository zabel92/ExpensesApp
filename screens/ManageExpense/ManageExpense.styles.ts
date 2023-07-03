import { GlobalStyles } from "./../../constants/styles";
import { StyleSheet } from "react-native";

export const useStyles = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      backgroundColor: GlobalStyles.colors.primary800,
    },

    deleteContainer: {
      paddingTop: 8,
      marginTop: 16,
      borderTopWidth: 2,
      borderTopColor: GlobalStyles.colors.primary200,
      alignItems: "center",
    },
  });
  return {
    styles,
  };
};
