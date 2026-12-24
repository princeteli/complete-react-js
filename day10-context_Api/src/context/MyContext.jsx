import { createContext, useState } from "react";

// first blank store ko set up karna hai
export const MyStore = createContext();

// second me store ke liye proveder banana hai jo dta handle kare or data sent kare components ko
export function ContextProveder({ children }) {
  const [data, setData] = useState("Me context data hu...");

  return <MyStore.Provider value={data}>{children}</MyStore.Provider>;
}
