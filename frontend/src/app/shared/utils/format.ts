export function formatCurrency(value: number | undefined | null): string {
  const n = value ?? 0;
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatDate(iso: string | undefined): string {
  if (!iso) {
    return '—';
  }
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) {
    return iso;
  }
  return `${d}/${m}/${y}`;
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}