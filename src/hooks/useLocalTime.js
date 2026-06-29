import { useState, useEffect } from "react";

const getState = () => {
  const hour = new Date().getHours();
  const greeting =
    hour >= 5 && hour < 12 ? "Good morning" :
    hour >= 12 && hour < 17 ? "Good afternoon" :
    hour >= 17 && hour < 21 ? "Good evening" : "Good night";
  return { hour, greeting };
};

/** Returns { hour, greeting } — refreshes every minute. */
export const useLocalTime = () => {
  const [state, setState] = useState(getState);

  useEffect(() => {
    const id = setInterval(() => setState(getState()), 60_000);
    return () => clearInterval(id);
  }, []);

  return state;
};
