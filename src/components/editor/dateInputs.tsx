import { DatePicker } from 'antd';
import { useI18n } from '../../i18n';
import { formatRange, formatSingleMonth, parseMonth, parseRange } from './dateUtils';

export function MonthPicker({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <DatePicker
      picker="month"
      value={parseMonth(value)}
      onChange={(d) => onChange(formatSingleMonth(d))}
      format="YYYY-MM"
      placeholder={placeholder}
      style={{ width: '100%' }}
      allowClear
    />
  );
}

export function MonthRangePicker({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const { t } = useI18n();
  const presentText = t('common.present');

  return (
    <DatePicker.RangePicker
      picker="month"
      value={parseRange(value)}
      onChange={(range) => {
        if (!range) {
          onChange('');
          return;
        }
        onChange(formatRange([range[0], range[1]], presentText));
      }}
      format="YYYY.MM"
      placeholder={[placeholder ?? t('common.startDate'), placeholder ?? t('common.endDate')]}
      style={{ width: '100%' }}
      allowEmpty={[false, true]}
    />
  );
}
