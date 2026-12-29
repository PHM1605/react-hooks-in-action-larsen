import { useContext, useState } from "react";
import UsersList from "./UsersList";
import UserDetails from "./UserDetails";
import UserContext from "./UserContext";

export default function UsersPage() {
  const [user, setUser] = useState(null); // when click to choose
  
  const {user: loggedInUser} = useContext(UserContext); // in Context
  
  const currentUser = user || loggedInUser
  
  return (
    <main className="users-page">
      <UsersList user={currentUser} setUser={setUser}/>
      <UserDetails user={currentUser} />
    </main>
  )
}