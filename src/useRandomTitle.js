import { useState } from "react";
import useDocumentTitle from "./useDocumentTitle";


const getRandomIndex = length => Math.floor(Math.random() * length);

// argument: list of Greetings to choose
export default function useRandomTitle(titles=["Hello"]) {
  const [index, setIndex] = useState(
    () => getRandomIndex(titles.length)
  );
  
  useDocumentTitle(titles[index]);
  
  return () => setIndex(getRandomIndex(titles.length));
}