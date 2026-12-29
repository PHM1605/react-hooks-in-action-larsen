import { useState } from "react";
import useDocumentTitle from "./useDocumentTitle";
import useRandomTitle from "./useRandomTitle";

const greetings = ["Hello", "Ciao", "Hola", "こんにちは"];

export default function SayHello() {
  // return: a Callback
  const nextTitle = useRandomTitle(greetings);

  return (
    <button onClick={nextTitle}>Say Hi</button>
  )
}