import { useMemo, useState, useEffect, Fragment } from "react"
import { getGrid, transformBookings } from "./grid-builder";
import { getBookings } from "../../utils/api"; // expensive DB interaction
import Spinner from "../UI/Spinner";

// props "booking" and "setBooking": to highlight User Selection
export default function BookingsGrid({week, bookable, booking, setBooking}) {
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState(false);
  
  // Fetching Grid again only when 1/ select another bookable and 2/ navigate to another week
  const {grid, sessions, dates} = useMemo(
    () => bookable ? getGrid(bookable, week.start) : {},
    [bookable, week.start]
  )
  
  // fetch Bookings
  useEffect(() => {
    if (bookable) {
      // NOTE: this flag is important for CLICKING MANY TIMES
      // - when User clicks 1st time => True
      // - when User clicks 2nd time too fast => useEffect runs again => runs "doUpdate = False"
      // - when Request 1 returns => the "if(doUpdate)..." does NOT run
      // - Request 2 will have its own "doUpdate" = True => setBookings only for Request 2
      let doUpdate = true;
      
      setBookings(null);
      setError(false);
      setBooking(null);
      
      getBookings(bookable.id, week.start, week.end)
      .then(resp => {
        if (doUpdate) {
          setBookings(transformBookings(resp));
        }
      })
      .catch(setError);
      
      return () => doUpdate = false;
    }
  }, [week, bookable, setBooking])
  
  function cell(session, date) {
    // no data => cellData = {session, date, bookableId, title: ""}
    // with Booking data => cellData = {session, date, bookableId, title, bookerId, id}
    const cellData = bookings?.[session]?.[date] || grid[session][date];
    const isSelected = booking?.session === session  && booking?.date === date;
    return (
      <td key={date}
        className={isSelected ? "selected" : null}
        onClick={bookings ? ()=>setBooking(cellData) : null} // allow clicking only after Bookings are fully loaded
      >
        {cellData.title}
      </td>
    )
  }
  
  if (!grid) {
    return <p>Loading...</p>
  }
  
  return (
    <Fragment>
      {error && (
        <p className="bookingsError">
          {`There was a problem loading the bookings data (${error})`}
        </p>
      )}
      <table className={bookings ? "bookingsGrid active" : "bookingsGrid"}>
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