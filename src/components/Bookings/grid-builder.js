// To convert from Session Number to Session String
import data from "../../static.json";
import { addDays, shortISO } from "../../utils/date-wrangler";

const {sessions: sessionNames} = data;

export function getGrid(bookable, startDate) {
  // dates that a Bookable is available for booking
  const dates = bookable.days.sort().map(
    d => shortISO(addDays(startDate, d))
  );
  // Available sessions (e.g. breakfast, lunch, ...) for a Bookable
  const sessions = bookable.sessions.map(i => sessionNames[i]);
  
  // grid["morning"][date] = {session, date, bookableId, title}
  const grid = {}
  sessions.forEach(session => {
    grid[session] = {};
    dates.forEach(date => grid[session][date] = {
      session,
      date,
      bookableId: bookable.id,
      title: ""
    })
  })
  return {
    grid,
    dates, // dates that are available for booking of this Bookable
    sessions, // sessions that are available for a Bookable
  }
}

// convert from [booking1, booking2,...] to {<session>: {<date>: booking1}, ...}
export function transformBookings(bookingsArray) {
  // (accumulator, currentValue) => {...}
  // {}: initial value of the Accumulator
  // bookings = Accumulator = {"morning": {"2023-08-12": xxx}, "lunch": ...}
  return bookingsArray.reduce((bookings, booking) => {
    const {session, date} = booking
    if (!bookings[session]) {
      bookings[session] = {}
    }
    bookings[session][date] = booking
    return bookings;
  }, {})
}