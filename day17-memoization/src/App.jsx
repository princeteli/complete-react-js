import React, { useCallback, useMemo } from "react";
import Home from "./components/Home";
import About from "./components/About";
import { useState } from "react";

const App = () => {
  console.log("App rendering...");
  const [c, setC] = useState(0);
  const [user, setUser] = useState({ name: "prince" });

  const greet = useCallback(() => {
    console.log("hey.. godd morning...");
  }, []);

  const calculation = useMemo( () => {
    console.log('calculation is running...')
    let sum = 0;
    for (let i = 0; i < 100000000; i++) sum += i;
    return sum;
  },[] )

  return (
    <div>
      <h1>Memoization</h1>
      <p>{c}</p>
      <button onClick={() => setC(c + 1)}>Increm</button>
      <p>{user.name}</p>
      <button onClick={() => setUser({ ...user, name: "change " })}>
        name change
      </button>
      <h2>My calculation is {calculation} </h2>
      <Home greet={greet} user={user} />
      <About greet={greet} />
    </div>
  );
};

export default App;
