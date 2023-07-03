import { deleteExpense } from "../store/expenses";
import { useAppDispatch } from "../store/redux";

const useRemoveExpense = () => {
  const dispatch = useAppDispatch();

  const removeExpense = (id: string) => {
    dispatch(deleteExpense(id));
  };
  return {
    removeExpense,
  };
};

export default useRemoveExpense;
