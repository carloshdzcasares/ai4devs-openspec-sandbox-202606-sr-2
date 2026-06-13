const rtf = new Intl.RelativeTimeFormat('es', {
  numeric: 'auto',
  style: 'long',
});

type RelativeTimeUnit =
  | Intl.RelativeTimeFormatUnit
  | 'quarter';

export function formatRelativeTime(isoDate: string): string {
  const timestamp = Date.parse(isoDate);

  if (Number.isNaN(timestamp)) {
    return '';
  }

  const diffInSeconds = Math.round((timestamp - Date.now()) / 1000);

  const divisions: ReadonlyArray<{
    amount: number;
    unit: RelativeTimeUnit;
  }> = [
    { amount: 60, unit: 'second' },
    { amount: 60, unit: 'minute' },
    { amount: 24, unit: 'hour' },
    { amount: 7, unit: 'day' },
    { amount: 4.34524, unit: 'week' },
    { amount: 12, unit: 'month' },
    { amount: Number.POSITIVE_INFINITY, unit: 'year' },
  ];

  let duration = diffInSeconds;

  for (const { amount, unit } of divisions) {
    if (Math.abs(duration) < amount) {
      return rtf.format(Math.round(duration), unit);
    }

    duration /= amount;
  }

  return rtf.format(Math.round(duration), 'year');
}