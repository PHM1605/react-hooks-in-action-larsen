import { useEffect, useState } from "react";

export default function WindowSizeOnce() {
  const [size, setSize] = useState(getSize());

  function getSize() {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }
  
  useEffect(() => {
    function handleResize() {
      setSize(getSize());
    }
    
    window.addEventListener('resize', handleResize)
    
    // NOTE: clean Event Listener when leave OR when useEffect is run again
    return () => window.removeEventListener('resize', handleResize);
  }, []) // run only ONCE 
  
  return <p>
    Width: {size.width}, Height: {size.height}
  </p>
  
}