import { createContext, useEffect, useState } from "react";

// consumer
export const MyStore = createContext();

// provider
export function ContextProvider({ children }) {
  const [count, setCount] = useState(0);
  const [toggle,setToggle] = useState(true)

  useEffect(() => {
    console.log("context rendering...");
  }, []);

  
  return (
    <MyStore.Provider value={{ count, setCount ,toggle,setToggle}}>{children}</MyStore.Provider>
  );
}

