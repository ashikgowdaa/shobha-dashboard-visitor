import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * Converts a datetime string to IST if it's in UTC,
 * otherwise returns the same IST date-time.
 * 
 * @param dateTimeString - Input date string (UTC or IST)
 * @returns formatted IST date-time string
 */
export const toIST = (dateTimeString: string): string => {
    console.log(dateTimeString)
  if (!dateTimeString) return "";

  const isUTC =
    dateTimeString?.endsWith("Z") || dateTimeString.includes("+00:00");

  if (isUTC) {
    // Convert UTC → IST
    return dayjs.utc(dateTimeString).tz("Asia/Kolkata").format("YYYY-MM-DD HH:mm:ss");
  } else {
    // Assume it's already IST → just format
    return dayjs(dateTimeString).format("YYYY-MM-DD HH:mm:ss");
  }
};
