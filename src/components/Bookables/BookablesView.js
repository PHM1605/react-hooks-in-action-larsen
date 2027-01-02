import { Link, useParams } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import getData from "../../utils/api";

import BookablesList from "./BookablesList";
import BookableDetails from "./BookableDetails";
import PageSpinner from "../UI/PageSpinner";

export default function BookablesView() {
  const {data: bookables=[], status, error} = useQuery({
    queryKey: "bookables",
    queryFn: () => getData("http://localhost:3001/bookables") 
  });

  const {id} = useParams(); 
  
  // bookable: {id, group, title, notes, days, sessions}
  const bookable = bookables.find(
    b=>String(b.id) === id
  ) || bookables[0];

  if (status === "error") {
    return <p>{error.message}</p>
  }

  if (status === "pending") {
    return <PageSpinner />
  }
  
  return (
    <main className="bookables-page">
      {/* Left panel */}
      <div>
        <BookablesList 
          bookable={bookable} 
          bookables={bookables}
          getUrl={id => `/bookables/${id}`} // Callback to convert ID to URL
        />
        <p className="controls">
          <Link className="btn" 
            to="/bookables/new"
            replace={true}
          >
            <FaPlus />
            <span>New</span>
          </Link>
        </p>

      </div>
      {/* Right panel */}
      <BookableDetails bookable={bookable} />
    </main>
  )
}