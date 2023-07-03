import { StyleSheet } from "react-native";
import { GlobalStyles } from "../../constants/styles";

export const useStyles = () => {
  const styles = StyleSheet.create({
    form: {
      marginTop: 40,
    },
    title: {
      fontSize: 24,
      marginVertical: 24,
      textAlign: "center",
      fontWeight: "bold",
      color: "white",
    },
    errorText: {
      textAlign: "center",
      color: GlobalStyles.colors.error500,
      margin: 8,
    },
    inputsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    rowInput: {
      flex: 1,
    },
    buttons: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
    },
    button: {
      minWidth: 120,
      marginHorizontal: 8,
    },
  });
  return {
    styles,
  };
};
