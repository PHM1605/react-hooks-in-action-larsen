import { useEffect, useState } from "react";
import getData from "./api";

export default function useFetch(url) {
  const [data, setData] = useState(); // undefined, primitive, array, object
  const [error, setError] = useState(null); 
  const [status, setStatus] = useState("idle"); // idle/loading/success/error
  
  useEffect(() => {
    // NOTE: this flag is important for FETCH MANY TIMES
    // - when User clicks 1st time => True
    // - when User clicks 2nd time too fast => useEffect runs again => runs "doUpdate = False"
    // - when Request 1 returns => the "if(doUpdate)..." does NOT run
    // - Request 2 will have its own "doUpdate" = True => setBookings only for Request 2
    let doUpdate = true; 
    
    setStatus("loading");
    setData(undefined);
    setError(null);
    
    getData(url)
    .then(data => {
      if (doUpdate) {
        setData(data);
        setStatus("success");
      }
    })
    .catch(error => {
      if(doUpdate) {
        setError(error);
        setStatus("error")
      }
    });
    return () => doUpdate = false;
  }, [url]);
  
  return {data, status, error}
}