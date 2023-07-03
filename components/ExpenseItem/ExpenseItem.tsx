import { useNavigation } from "@react-navigation/native";
import React from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { View, Text, Pressable } from "react-native";
import { getFormattedDate } from "../../utils/date";
import { useStyles } from "./ExpenseItem.styles";

export type TExpenseItem = {
  description: string;
  amount: number;
  date: Date;
  id: string;
};

const ExpenseItem = ({ id, description, amount, date }: TExpenseItem) => {
  const { styles } = useStyles();

  type StackParamList = {
    ManageExpense: { expenseId: string };
  };
  type NavigationProps = NativeStackNavigationProp<StackParamList>;

  const navigation = useNavigation<NavigationProps>();

  const expensePressHandler = () => {
    navigation.navigate("ManageExpense", {
      expenseId: id,
    });
  };

  return (
    <Pressable
      onPress={expensePressHandler}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={styles.expenseItem}>
        <View>
          <Text style={[styles.textBase, styles.description]}>
            {description}
          </Text>
          <Text style={styles.textBase}>{getFormattedDate(date)}</Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.amount}>{amount.toFixed(2)}</Text>
        </View>
      </View>
    </Pressable>
  );
};

export default ExpenseItem;
