import React from "react";
import { View, Text } from "react-native";
import { ExpensesState } from "../../store/expenses";
import { useStyles } from "./ExpensesSummery.styles";

type TExpensesSummery = {
  expenses: ExpensesState[];
  periodName: string;
};

const ExpensesSummery = ({ expenses, periodName }: TExpensesSummery) => {
  const { styles } = useStyles();

  const expensesSum = expenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.period}>{periodName}</Text>
      <Text style={styles.sum}>${expensesSum.toFixed(2)}</Text>
    </View>
  );
};

export default ExpensesSummery;
