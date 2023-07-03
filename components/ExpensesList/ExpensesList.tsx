import React from "react";
import { FlatList } from "react-native";
import { ExpensesState } from "../../store/expenses";
import ExpenseItem from "../ExpenseItem/ExpenseItem";

const renderExpenseItem = ({ item }: { item: ExpensesState }) => {
  return <ExpenseItem {...item} />;
};

const ExpensesList = ({ expenses }: { expenses: ExpensesState[] }) => {
  return (
    <FlatList
      data={expenses}
      renderItem={renderExpenseItem}
      keyExtractor={(item) => item.id}
    />
  );
};

export default ExpensesList;
