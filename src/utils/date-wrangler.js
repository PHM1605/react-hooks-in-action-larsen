// Shift the date by number of days specified
export function addDays(date, daysToAdd) {
  const clone = new Date(date.getTime())
  clone.setDate(clone.getDate() + daysToAdd);
  return clone;
}

// Get object of {Current Date, Date of Week Start, Date of Week End}
export function getWeek(forDate, daysOffset=0) {
  const date = addDays(forDate, daysOffset); // offset the input Date by daysOffset days first
  const day = date.getDay() // get day-of-week e.g. 0 for Sunday, 1 for Monday, ...
  return {
    date, 
    start: addDays(date, -day), // if Monday => Week Start = 1 day prior = Sunday
    end: addDays(date, 6-day) // if Monday => Week End = 5 days later = Saturday
  }
}

// e.g. "2020-08-03"
export function shortISO(date) {
  return date.toISOString().split("T")[0]
}

export const isDate = date => !isNaN(Date.parse(date));