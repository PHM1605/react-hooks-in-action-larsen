import { useMemo } from "react";
import {shortISO, isDate} from "../../utils/date-wrangler";
import {getGrid, transformBookings} from "./grid-builder";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import getData from "../../utils/api";

export function useBookings (bookableId, startDate, endDate) {
  const start = shortISO(startDate);
  const end = shortISO(endDate);
  
  const urlRoot = "http://localhost:3001/bookings";
  const queryString = `bookableId=${bookableId}&date_gte=${start}&date_lte=${end}`;
  
  const query = useQuery({
    queryKey: ["bookings", bookableId, start, end],
    queryFn: () => getData(`${urlRoot}?${queryString}`)
  });

  return {
    // {bookings, data, status, error}
    bookings: query.data ? transformBookings(query.data) : {},
    ...query 
  }
}

export function useGrid(bookable, startDate) {
  // Fetching Grid again only when 1/ select another bookable and 2/ navigate to another week
  return useMemo(
    () => bookable ? getGrid(bookable, startDate) : {},
    [bookable, startDate]
  );
}

// returns: {date, bookableId}
export function useBookingsParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchDate = searchParams.get("date");
  const bookableId = searchParams.get("bookableId");

  // check if Date is valid; if not get current Date
  const date = isDate(searchDate) ? new Date(searchDate) : new Date();
  // Try convert bookableId to Integer
  const idInt = parseInt(bookableId, 10);
  const hasId = !isNaN(idInt);

  // to set Parameters on URL => create {bookableId, date} object
  function setBookingsDate(date) {
    const params = {};
    if (hasId) {
      params.bookableId = bookableId;
    }
    if (isDate(date)) {
      params.date = date;
    }
    if (params.date || params.bookableId !== undefined) {
      setSearchParams(params, {replace: true});
    }
  }

  return {
    date,
    bookableId: hasId ? idInt : undefined,
    setBookingsDate // include the Function to set Parameters
  }
}