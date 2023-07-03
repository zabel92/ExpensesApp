import { addExpense, ExpensesState } from "../store/expenses";
import { useAppDispatch } from "../store/redux";

const useAddExpense = () => {
  const dispatch = useAppDispatch();

  const setExpense = (newExpense: ExpensesState) => {
    dispatch(addExpense(newExpense));
  };
  return {
    setExpense,
  };
};

export default useAddExpense;
