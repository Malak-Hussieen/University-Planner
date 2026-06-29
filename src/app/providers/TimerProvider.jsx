import React, { createContext, useContext, useEffect, useState } from "react";

// Single setInterval for the whole app.
// All exam countdown cards subscribe here — never create their own interval.
const TimerContext = createContext(null);

export function TimerProvider({ children }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id); // safe on HMR / StrictMode double-mount
  }, []);

  return <TimerContext.Provider value={now}>{children}</TimerContext.Provider>;
}

export function useGlobalTimer() {
  const ctx = useContext(TimerContext);
  if (ctx === null) throw new Error("useGlobalTimer must be inside <TimerProvider>");
  return ctx; // current timestamp in ms, ticks every 1s
}
