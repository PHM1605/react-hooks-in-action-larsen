import { useMemo, useState, useEffect, Fragment } from "react"
import { getGrid, transformBookings } from "./grid-builder";
import { getBookings } from "../../utils/api"; // expensive DB interaction
import Spinner from "../UI/Spinner";
import { useBookings, useGrid } from "./bookingHooks";

// props "booking" and "setBooking": to highlight User Selection
export default function BookingsGrid({week, bookable, booking, setBooking}) {
  const {bookings, status, error} = useBookings(bookable?.id, week.start, week.end);
  const {grid, sessions, dates} = useGrid(bookable, week.start)
  
  
  // deselect Booking when switching weeks or bookables
  useEffect(() =>{
    setBooking(null);
  }, [bookable, week.start, setBooking])
  
  function cell(session, date) {
    // no data => cellData = {session, date, bookableId, title: ""}
    // with Booking data => cellData = {session, date, bookableId, title, bookerId, id}
    const cellData = bookings?.[session]?.[date] || grid[session][date];
    const isSelected = booking?.session === session  && booking?.date === date;
    return (
      <td key={date}
        className={isSelected ? "selected" : null}
        onClick={status==="success" ? ()=>setBooking(cellData) : null} // allow clicking only after Bookings are fully loaded
      >
        {cellData.title}
      </td>
    )
  }
  
  if (!grid) {
    return <p>Waiting for bookable and week details...</p>
  }
  
  return (
    <Fragment>
      {status==="error" && (
        <p className="bookingsError">
          {`There was a problem loading the bookings data (${error})`}
        </p>
      )}
      <table className={status==="success" ? "bookingsGrid active" : "bookingsGrid"}>
        <thead>
          <tr>
            {/* top-left is status loader */}
            <th><span className="status"><Spinner /></span></th>
            {/* 1st row is Dates */}
            {dates.map(d => (
              <th key={d}>
                {(new Date(d)).toDateString()}
              </th>
            ))}
          </tr>
        </thead>
        
        <tbody>
          {sessions.map(session => (
            <tr key={session}>
              <th>{session}</th>
              {dates.map(date => cell(session, date))}
            </tr>
          ))}
        </tbody>
      </table>
      
    </Fragment>
    
  )
}