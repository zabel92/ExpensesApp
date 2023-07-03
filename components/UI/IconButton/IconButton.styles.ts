import { StyleSheet } from "react-native";

export const useStyles = () => {
  const styles = StyleSheet.create({
    buttonContainer: {
      padding: 6,
      margin: 8,
      borderRadius: 24,
      marginVertical: 2,
    },
    pressed: {
      opacity: 0.75,
    },
  });
  return {
    styles,
  };
};
