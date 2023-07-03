import React, { ReactNode } from "react";
import { View, Text, Pressable } from "react-native";
import { useStyles } from "./Button.styles";

type ButtonProps = {
  children: ReactNode;
  onPress: () => void;
  mode: string;
  style: {};
};

const Button = ({ children, onPress, mode, style }: ButtonProps) => {
  const { styles } = useStyles();
  return (
    <View style={style}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <View style={[styles.button, mode === "flat" && styles.flat]}>
          <Text style={[styles.buttonText, mode === "flat" && styles.flatText]}>
            {children}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};

export default Button;
