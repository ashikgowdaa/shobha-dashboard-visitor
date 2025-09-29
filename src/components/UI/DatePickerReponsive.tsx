import { Calendar } from 'lucide-react';
import { DatePicker } from 'rsuite';
import 'rsuite/DatePicker/styles/index.css';
const DatePickerReponsive = () => {
  return (
    <DatePicker
    format="dd MMM yyyy hh:mm:ss aa"
    showMeridiem
    caretAs={Calendar}
  />
  )
}

export default DatePickerReponsive