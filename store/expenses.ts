import { createSlice } from "@reduxjs/toolkit";

export type ExpensesState = {
  id: string;
  description: string;
  amount: number;
  date: Date;
};
export type IState = {
  expenses: ExpensesState[];
};

const initialState: IState = {
  expenses: [],
};

const expensesSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    setExpenses: (state, action) => {
      const inverted = action.payload.reverse();
      state.expenses = inverted;
    },
    addExpense: (state, action) => {
      state.expenses = [action.payload, ...state.expenses];
    },
    deleteExpense: (state, action) => {
      const filteredList = state.expenses.filter(
        (expense) => expense.id !== action.payload
      );
      state.expenses = filteredList;
    },
    updateExpense: (state, action) => {
      const { id, expense } = action.payload;

      state.expenses = state.expenses.map((item: ExpensesState) =>
        item.id === id
          ? {
              ...item,
              description: expense.description,
              amount: expense.amount,
              date: expense.date,
            }
          : item
      );
    },
  },
});

export const addExpense = expensesSlice.actions.addExpense;
export const deleteExpense = expensesSlice.actions.deleteExpense;
export const updateExpense = expensesSlice.actions.updateExpense;
export const setExpenses = expensesSlice.actions.setExpenses;

export default expensesSlice.reducer;
