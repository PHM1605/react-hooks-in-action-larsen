import { useEffect, useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  
  // get locally stored value for the Key
  useEffect(() => {
    const storedValue = window.localStorage.getItem(key);
    if (storedValue) {
      setValue(storedValue);
    }
  }, [key]);
  
  // save latest value for Key in local storage
  useEffect(() => {
    window.localStorage.setItem(key, value);
  }, [key, value]);
  
  return [value, setValue];
  
}