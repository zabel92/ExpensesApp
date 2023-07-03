import React from "react";
import { View, ActivityIndicator } from "react-native";
import { useStyles } from "./LoadingOverlay.styles";

const LoadingOverlay = () => {
  const { styles } = useStyles();
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="white" />
    </View>
  );
};

export default LoadingOverlay;
