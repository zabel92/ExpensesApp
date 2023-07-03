import React from "react";
import { View, Text } from "react-native";
import { useStyles } from "./ErrorOverlay.styles";

const ErrorOverlay = ({ message }: { message: string }) => {
  const { styles } = useStyles();

  return (
    <View style={styles.container}>
      <Text style={[styles.text, styles.title]}>An error occurred!</Text>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

export default ErrorOverlay;
