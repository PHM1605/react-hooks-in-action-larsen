import { useEffect, useState } from "react";

// Example App that use "useEffect" every render
export default function SayHello() {
  const greetings = ["Hello", "Ciao", "Hola"];
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    document.title = greetings[index];
  })
  
  function updateGreeting() {
    setIndex(Math.floor(Math.random() * greetings.length));
  }
  
  return <button onClick={updateGreeting}>Say Hi</button>
}