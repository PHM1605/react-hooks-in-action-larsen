import { useState } from "react";
import BookablesList from "../Bookables/BookablesList";
import Bookings from "./Bookings";
import { useBookingsParams } from "./bookingHooks";
import PageSpinner from "../UI/PageSpinner";
import useFetch from "../../utils/useFetch";
import { shortISO } from "../../utils/date-wrangler";

export default function BookingsPage() {
  const {data: bookables=[], status, error} = useFetch(
    "http://localhost:3001/bookables"
  )
  const {date, bookableId} = useBookingsParams();
  // if bookableId not valid, we use the 1st bookable
  const bookable = bookables.find(
    b => b.id == bookableId
  ) || bookables[0];

  function getUrl(id) {
    // if invalid Date we send "/bookings?bookableId=xxx" only
    const root = `/bookings?bookableId=${id}`;
    return date ? `${root}&date=${shortISO(date)}` : root;
  }

  if (status === "error") {
    return <p>{error.message}</p>
  }

  if (status === "loading") {
    return <PageSpinner />
  }

  return (
    <main className="bookings-page">
      <BookablesList bookable={bookable} 
        bookables={bookables} 
        getUrl={getUrl}/>
      <Bookings bookable={bookable} />
    </main>
  )
}