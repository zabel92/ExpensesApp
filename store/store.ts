import { configureStore } from "@reduxjs/toolkit";

import expensesReducer from "./expenses";

export const store = () => {
  return configureStore({
    reducer: expensesReducer,
  });
};
export type RootState = ReturnType<typeof expensesReducer>;
export type AppStore = ReturnType<typeof store>;
export type AppDispatch = AppStore["dispatch"];
