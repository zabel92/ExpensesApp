import React, { useEffect, useState } from "react";
import ExpensesOutput from "../../components/ExpensesOutput/ExpensesOutput";
import ErrorOverlay from "../../components/UI/ErrorOverlay/ErrorOverlay";
import LoadingOverlay from "../../components/UI/LoadingOverlay/LoadingOverlay";
import { ExpensesState, setExpenses } from "../../store/expenses";
import { useAppDispatch, useAppSelector } from "../../store/redux";
import { getDateMinusDate } from "../../utils/date";
import { getExpenses } from "../../utils/http";

const RecentExpenses = () => {
  const expenses = useAppSelector((state) => state.expenses);
  const dispatch = useAppDispatch();

  const [isFetching, setIsFetching] = useState<boolean>(true);
  const [error, setError] = useState<string | null>();

  useEffect(() => {
    const fetchExpenses = async () => {
      setIsFetching(true);
      try {
        const expenses = await getExpenses();
        dispatch(setExpenses(expenses));
      } catch (error) {
        setError("Could not fetch expenses!");
      }
      setIsFetching(false);
    };
    fetchExpenses();
  }, []);

  if (error && !isFetching) {
    return <ErrorOverlay message={error} />;
  }

  if (isFetching) {
    return <LoadingOverlay />;
  }

  const recentExpenses = expenses.filter((expense) => {
    const today = new Date();
    const date7DaysAgo = getDateMinusDate(today, 7);

    return expense.date >= date7DaysAgo && expense.date <= today;
  });

  return (
    <ExpensesOutput
      expenses={recentExpenses}
      expensesPeriod="Last 7 days"
      fallbackText="No expenses registered for the last 7 days."
    />
  );
};

export default RecentExpenses;
