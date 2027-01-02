import { shortISO } from "../../utils/date-wrangler";
import { useQuery } from "@tanstack/react-query";
import { useBookingsParams } from "./bookingHooks";
import getData from "../../utils/api";

import BookablesList from "../Bookables/BookablesList";
import Bookings from "./Bookings";
import PageSpinner from "../UI/PageSpinner";

export default function BookingsPage() {
  const {data: bookables=[], status, error} = useQuery({
    queryKey: "bookables",
    queryFn: () => getData("http://localhost:3001/bookables")
  });
    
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

  if (status === "pending") {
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