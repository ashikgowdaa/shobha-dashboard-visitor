import React from 'react';
import { Calendar1Icon } from 'lucide-react';
import { DatePicker } from 'rsuite';
import 'rsuite/DatePicker/styles/index.css';



interface ReusableDatePickerProps {
  label?: string;
  error?: string;
  value?: Date | null;
  onChange?: (value: Date | null) => void;
  format?: string;
  className?: string;
  showMeridiem?: boolean;
  placeholder?: string;
  disabled?: boolean;
}

const ReusableDatePicker: React.FC<ReusableDatePickerProps> = ({
  error,
  value,
  onChange,
  format = "dd MMM yyyy hh:mm:ss aa",
  className,
  showMeridiem = true,
  placeholder,
  disabled = false
}) => {


  return (
    <div className={`mb-4 flex flex-col gap-1 h-16 ${className}`}>
      {placeholder && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {placeholder}
        </label>
      )}
      
      <DatePicker
        showMeridiem={showMeridiem}
        disabled={disabled}
        format={format}
        caretAs={Calendar1Icon}
        style={{ width: '100%', height: '100%' }}
        value={value ? value : null}
        onChange={(date) => {
          onChange?.(date);
        }}
        placement="topStart"
     
      />
      {error && (
        <p className="text-red-500 text-xs font-semibold">{error}</p>
      )}
    </div>
  );
};

export default ReusableDatePicker;
