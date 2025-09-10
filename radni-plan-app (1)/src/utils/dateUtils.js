// Utility functions for accurate date and week calculations

/**
 * Get the ISO week number for a given date
 */
export function getISOWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/**
 * Get the current ISO week number
 */
export function getCurrentWeek() {
  return getISOWeekNumber(new Date());
}

/**
 * Get the first day (Monday) of an ISO week
 */
export function getFirstDayOfWeek(year, week) {
  const jan1 = new Date(year, 0, 1);
  const jan1DayOfWeek = jan1.getDay() || 7; // Convert Sunday (0) to 7
  
  // Calculate days to add to get to Monday of week 1
  const daysToMonday = 8 - jan1DayOfWeek;
  const firstMonday = new Date(year, 0, 1 + daysToMonday);
  
  // If Jan 1 is Fri, Sat, or Sun, week 1 starts next Monday
  if (jan1DayOfWeek > 4) {
    firstMonday.setDate(firstMonday.getDate() + 7);
  }
  
  // Add weeks to get to the target week
  const targetDate = new Date(firstMonday);
  targetDate.setDate(firstMonday.getDate() + (week - 1) * 7);
  
  return targetDate;
}

/**
 * Get all days of a week (Monday to Sunday)
 */
export function getWeekDays(year, week) {
  const monday = getFirstDayOfWeek(year, week);
  const days = [];
  
  for (let i = 0; i < 7; i++) {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    days.push(day);
  }
  
  return days;
}

/**
 * Get week info with proper date calculations
 */
export function getWeekInfo(year, week) {
  const weekDays = getWeekDays(year, week);
  const startDate = weekDays[0]; // Monday
  const endDate = weekDays[6]; // Sunday
  
  // Determine primary month (month that contains most days of the week)
  const monthCounts = {};
  weekDays.forEach(day => {
    const month = day.getMonth();
    monthCounts[month] = (monthCounts[month] || 0) + 1;
  });
  
  const primaryMonth = parseInt(Object.keys(monthCounts).reduce((a, b) => 
    monthCounts[parseInt(a)] > monthCounts[parseInt(b)] ? a : b
  ));
  
  const monthNames = [
    "Januar", "Februar", "Mart", "April", "Maj", "Jun",
    "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"
  ];
  
  const monthName = monthNames[primaryMonth];
  
  // Format date range
  const startDay = startDate.getDate();
  const startMonth = startDate.getMonth() + 1;
  const endDay = endDate.getDate();
  const endMonth = endDate.getMonth() + 1;
  
  const dateRange = startMonth === endMonth 
    ? `${startDay}-${endDay}.${startMonth}`
    : `${startDay}.${startMonth} - ${endDay}.${endMonth}`;
  
  return {
    weekNumber: week,
    year,
    startDate,
    endDate,
    monthName,
    dateRange
  };
}

/**
 * Get all weeks for a year
 */
export function getYearWeeks(year) {
  const weeks = [];
  
  // Most years have 52 weeks, some have 53
  const dec31 = new Date(year, 11, 31);
  const maxWeeks = getISOWeekNumber(dec31) === 1 ? 52 : 53;
  
  for (let week = 1; week <= maxWeeks; week++) {
    weeks.push(getWeekInfo(year, week));
  }
  
  return weeks;
}

/**
 * Filter weeks by month
 */
export function filterWeeksByMonth(weeks, monthName) {
  if (monthName === "Svi meseci") {
    return weeks;
  }
  
  return weeks.filter(week => week.monthName === monthName);
}

/**
 * Get days of week with proper names
 */
export function getWeekDayNames() {
  return [
    { key: "monday", label: "Ponedeljak", short: "PON" },
    { key: "tuesday", label: "Utorak", short: "UTO" },
    { key: "wednesday", label: "Sreda", short: "SRE" },
    { key: "thursday", label: "Četvrtak", short: "ČET" },
    { key: "friday", label: "Petak", short: "PET" },
    { key: "saturday", label: "Subota", short: "SUB" },
    { key: "sunday", label: "Nedelja", short: "NED" }
  ];
}

/**
 * Format date for display
 */
export function formatDate(date) {
  return `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
}

/**
 * Get month names
 */
export function getMonthNames() {
  return [
    "Svi meseci", "Januar", "Februar", "Mart", "April", "Maj", "Jun", 
    "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"
  ];
}