import { useState, Fragment, useCallback } from "react";
import BookablesList from "./BookablesList";
import BookableDetails from "./BookableDetails";
import PageSpinner from "../UI/PageSpinner";
import useFetch from "../../utils/useFetch";
import { Link, useParams } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

export default function BookablesView() {
  const {data: bookables=[], status, error} = useFetch("http://localhost:3001/bookables");
  const {id} = useParams(); 
  
  // bookable: {id, group, title, notes, days, sessions}
  const bookable = bookables.find(
    b=>String(b.id) === id
  ) || bookables[0];

  if (status === "error") {
    return <p>{error.message}</p>
  }

  if (status === "loading") {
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