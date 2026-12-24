import { createSlice } from "@reduxjs/toolkit";
import { loginUserAction } from "./authAction";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuth: false,
    isLoading: false,
  },
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.isAuth = true;
      state.isLoading = false;
    },
    removeUser: (state) => {
      state.user = null;
      state.isAuth = false;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUserAction.pending, (state, action) => {
        state.isLoading = true
      })
      .addCase(loginUserAction.fulfilled, (state, action) => {
        state.user = action.payload
        state.isAuth = true
        state.isLoading= false
      })
      .addCase(loginUserAction.rejected, (state, action) => {
        state.isLoading = false
      });
  },
});

export const { addUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
