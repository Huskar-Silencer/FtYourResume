import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';

const SINGLE_FORMAT = 'YYYY-MM';
const RANGE_FORMAT = 'YYYY.MM';

const PRESENT_WORDS = ['至今', 'Present', 'present', 'now'];

export const parseMonth = (value?: string): Dayjs | null => {
  if (!value) return null;
  const d = dayjs(value, ['YYYY-MM', 'YYYY.MM', 'YYYY/MM']);
  return d.isValid() ? d : null;
};

export const formatSingleMonth = (d: Dayjs | null): string =>
  d ? d.format(SINGLE_FORMAT) : '';

export const parseRange = (value?: string): [Dayjs | null, Dayjs | null] => {
  if (!value) return [null, null];
  const parts = value.split(' - ');
  const start = parseMonth(parts[0]);
  const end =
    parts[1] && !PRESENT_WORDS.includes(parts[1].trim()) ? parseMonth(parts[1]) : null;
  return [start, end];
};

export const formatRange = (range: [Dayjs | null, Dayjs | null], presentText: string): string => {
  const [s, e] = range;
  const start = s ? s.format(RANGE_FORMAT) : '';
  const end = e ? e.format(RANGE_FORMAT) : presentText;
  if (start && end) return `${start} - ${end}`;
  return start || '';
};
