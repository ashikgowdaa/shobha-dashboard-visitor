import React from 'react';
import { Calendar } from 'lucide-react';
import { DateRangePicker, type DateRangePickerProps } from 'rsuite';
import 'rsuite/DateRangePicker/styles/index.css';

interface ReusableDateRangePickerProps
  extends Omit<DateRangePickerProps, 'onChange' | 'value'> {
  label?: string;
  error?: string;
  value?: [Date, Date] | null;
  onChange?: (value: [Date, Date] | null) => void;
  className?: string;
}

const ReusableDateRangePicker: React.FC<ReusableDateRangePickerProps> = ({
  label,
  error,
  value,
  onChange,
  className,
  ...rest
}) => {
  return (
    <div className={` flex flex-col gap-1 justify-center items-center ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <DateRangePicker
      showOneCalendar
        caretAs={Calendar}
        // placement={placement}
        style={{ width: '100%', height: '100%' }}
        value={value || null}
        onChange={(range) => onChange?.(range)}
        {...rest}
      />

      {error && (
        <p className="text-red-500 text-xs font-semibold">{error}</p>
      )}
    </div>
  );
};

export default ReusableDateRangePicker;
