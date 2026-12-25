import { useRef, useState } from "react";

// USAGE: click "count Button" 3 times, click "ref.current button" 2 times, then click "count Button" again
export default function Counter() {
  // useState: cause re-render
  const [count, setCount] = useState(1);
  // useRef: doesn't cause re-render
  const ref = useRef(1);
  
  const incCount = () => setCount(c => c+1);
  
  const incRef = () => ref.current++;
  
  return (
    <div>
      <button onClick={incCount}>count: {count}</button>
      <hr />
      <button onClick={incRef}>ref.current: {ref.current}</button>
    </div>
  )
}