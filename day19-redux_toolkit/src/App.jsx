import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { chachaChange, chachaChange2 } from "./features/countSlice";

const App = () => {
  const { chacha } = useSelector((store) => store.chacha);
const dispatch = useDispatch()
  return (
    <div>
      <h1>React Redux Toolkit</h1>
      <h2>My chacha count is {chacha}</h2>
      <button onClick={() => dispatch(chachaChange("chilllka Mut"))}>increment</button>
      <button onClick={() => dispatch(chachaChange2())}>decrement</button>
    </div>
  );
};

export default App;
