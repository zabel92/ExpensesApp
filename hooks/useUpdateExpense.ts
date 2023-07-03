import { ExpensesState } from "./../store/expenses";
import { updateExpense } from "../store/expenses";
import { useAppDispatch } from "../store/redux";

const useUpdateExpense = () => {
  const dispatch = useAppDispatch();

  type updateData = {
    description: string;
    amount: number;
    date: Date;
  };

  const editExpense = (id: string, editedExpense: updateData) => {
    dispatch(updateExpense({ id, expense: editedExpense }));
  };

  return {
    editExpense,
  };
};

export default useUpdateExpense;
