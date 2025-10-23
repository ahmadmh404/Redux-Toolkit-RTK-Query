import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counter-slice";
import todoReducer from "./features/todos/todo-slice";
import { setupListeners } from "@reduxjs/toolkit/query";
import { productsAPI } from "./services/pokemon";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todoReducer,
    [productsAPI.reducerPath]: productsAPI.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsAPI.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
