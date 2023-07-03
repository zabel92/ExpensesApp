import { StyleSheet } from "react-native";
import { GlobalStyles } from "../../constants/styles";

export const useStyles = () => {
  const styles = StyleSheet.create({
    expenseItem: {
      padding: 12,
      marginVertical: 8,
      backgroundColor: GlobalStyles.colors.primary500,
      flexDirection: "row",
      justifyContent: "space-between",
      borderRadius: 6,
      elevation: 3,
      shadowColor: GlobalStyles.colors.gray500,
      shadowRadius: 4,
      shadowOffset: { width: 1, height: 1 },
      shadowOpacity: 0.4,
    },
    pressed: {
      opacity: 0.75,
    },
    textBase: {
      color: GlobalStyles.colors.primary50,
    },
    description: {
      fontSize: 16,
      marginBottom: 4,
      fontWeight: "bold",
    },
    amountContainer: {
      paddingHorizontal: 12,
      paddingVertical: 4,
      backgroundColor: "white",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 4,
      minWidth: 80,
    },
    amount: {
      fontWeight: "bold",
      color: GlobalStyles.colors.primary500,
    },
  });
  return {
    styles,
  };
};
