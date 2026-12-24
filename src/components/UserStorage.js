import { useEffect, useState } from "react";

export default function UserStorage() {
  const [user, setUser] = useState("Sanjiv");
  
  // This will run once to get User in Local Storage
  useEffect(() => {
    const storedUser = window.localStorage.getItem("user");
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);
  
  // This will run when User changes (when clicking)
  useEffect(() => {
    window.localStorage.setItem("user", user);
  }, [user]);
  
  return (
    <select value={user} onChange={e => setUser(e.target.value)}>
      <option>Jason</option>
      <option>Akiko</option>
      <option>Clarisse</option>
      <option>Sanjiv</option>
    </select>
  )
}
