import { configureStore } from "@reduxjs/toolkit";
import chachi from "../features/countSlice";

export const store = configureStore({
  reducer: {
    chacha: chachi,
  },
});
