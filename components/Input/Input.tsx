import React from "react";
import { View, Text, TextInput } from "react-native";
import { useStyles } from "./Input.styles";

const Input = ({ label, style, textInputConfig, invalid }: any) => {
  const { styles } = useStyles();

  return (
    <View style={[styles.inputContainer, style]}>
      <Text style={[styles.label, invalid && styles.invalidLabel]}>
        {label}
      </Text>
      <TextInput
        {...textInputConfig}
        style={[
          styles.input,
          textInputConfig.multiline && styles.inputMultiline,
          invalid && styles.invalidInput,
        ]}
      />
    </View>
  );
};

export default Input;
