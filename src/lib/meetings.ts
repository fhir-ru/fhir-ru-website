import { getCollection } from 'astro:content';

export async function getMeetings() {
  const meetings = await getCollection('meetings');
  return meetings.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}

const dateFormat = new Intl.DateTimeFormat('ru', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatMeetingDate(date: string) {
  return dateFormat.format(new Date(date));
}
