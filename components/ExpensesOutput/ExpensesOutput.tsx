import React from "react";
import { Text, View } from "react-native";
import ExpensesList from "../ExpensesList/ExpensesList";
import ExpensesSummery from "../ExpensesSummery/ExpensesSummery";
import { useStyles } from "./ExpensesOutput.styles";

const ExpensesOutput = ({ expenses, expensesPeriod, fallbackText }: any) => {
  const { styles } = useStyles();

  let content = <Text style={styles.infoText}>{fallbackText}</Text>;
  if (expenses.length > 0) {
    content = <ExpensesList expenses={expenses} />;
  }

  return (
    <View style={styles.container}>
      <ExpensesSummery expenses={expenses} periodName={expensesPeriod} />
      {content}
    </View>
  );
};

export default ExpensesOutput;
