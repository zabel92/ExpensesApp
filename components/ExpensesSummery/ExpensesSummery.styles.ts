import { StyleSheet } from "react-native";
import { GlobalStyles } from "../../constants/styles";

export const useStyles = () => {
  const styles = StyleSheet.create({
    container: {
      padding: 8,
      borderRadius: 6,
      backgroundColor: GlobalStyles.colors.primary50,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    period: {
      fontSize: 12,
      color: GlobalStyles.colors.primary400,
    },
    sum: {
      fontSize: 16,
      fontWeight: "bold",
      color: GlobalStyles.colors.primary500,
    },
  });
  return {
    styles,
  };
};
