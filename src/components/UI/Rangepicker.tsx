import React from 'react';
import { DatePicker } from 'antd';
import type { RangePickerProps } from 'antd/es/date-picker';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

interface ReusableRangePickerProps
  extends Omit<RangePickerProps, 'onChange' | 'onOk'> {
  onChange?: (
    dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null,
    dateStrings: [string, string]
  ) => void;
  onOk?: (dates: [dayjs.Dayjs | null, dayjs.Dayjs | null]) => void;
  label?: string;
  error?: string;
  showTime?: boolean;
}

const ReusableRangePicker: React.FC<ReusableRangePickerProps> = ({
  label,
  error,
  onChange,
  value,
  onOk,
  showTime = false,
  ...rest
}) => {
  return (
    <div className="mb-4 flex flex-col gap-1 w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <div className="w-full min-w-0">
        <RangePicker
          showTime={showTime}
          className="w-full"
          value={value || null}
          onChange={(dates, dateStrings) => {
            onChange?.(
              dates as [dayjs.Dayjs | null, dayjs.Dayjs | null],
              dateStrings as [string, string]
            );
          }}
          onOk={(dates) => {
            onOk?.(dates as [dayjs.Dayjs | null, dayjs.Dayjs | null]);
          }}
          {...rest}
          allowClear={false}
        />
      </div>

      {error && <p className="text-red-500 text-xs font-semibold">{error}</p>}
    </div>
  );
};

export default ReusableRangePicker;
