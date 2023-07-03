import React from "react";
import ExpensesOutput from "../../components/ExpensesOutput/ExpensesOutput";
import { useAppSelector } from "../../store/redux";

const AllExpenses = () => {
  const expenses = useAppSelector((state) => state.expenses);

  return (
    <ExpensesOutput
      expenses={expenses}
      expensesPeriod="Total"
      fallbackText="No registered expenses found!"
    />
  );
};

export default AllExpenses;
