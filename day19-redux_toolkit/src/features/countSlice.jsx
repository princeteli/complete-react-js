import { createSlice } from "@reduxjs/toolkit";

const chachaSlice = createSlice({
  name: "chacha",
  initialState: {
    chacha: 0,
  },
  reducers: {
    chachaChange: (state,action) => {
      console.log(action.payload)
      state.chacha++;
    },
    chachaChange2: (state) => {
      state.chacha--;
    },
  },
});

export const { chachaChange, chachaChange2 } = chachaSlice.actions;

export default chachaSlice.reducer;
