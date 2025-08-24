import dayjs from 'dayjs';

export function formatSlot(iso) {
  const d = dayjs(iso);
  return d.format('ddd, DD/MM/YYYY HH:mm');
}

export function nowIso() {
  return dayjs().toISOString();
}
