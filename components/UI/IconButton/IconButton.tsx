import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { View, Pressable } from "react-native";
import { useStyles } from "./IconButton.styles";

type TIconButton = {
  icon: any;
  size: number;
  color: string | undefined;
  onPress: () => void;
};

const IconButton = ({ icon, size, color, onPress }: TIconButton) => {
  const { styles } = useStyles();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={styles.buttonContainer}>
        <Ionicons name={icon} size={size} color={color} />
      </View>
    </Pressable>
  );
};

export default IconButton;
