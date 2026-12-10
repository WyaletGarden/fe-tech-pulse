export function formatCurrency(value: number): string {
  if (!Number.isFinite(value)) {
    return "—";
  }

  const absoluteValue = Math.abs(value);
  const maximumFractionDigits =
    absoluteValue > 0 && absoluteValue < 0.01 ? 20 : 2;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits,
  }).format(value);
}

export function formatPercentage(value: number): string {
  if (!Number.isFinite(value)) {
    return "—";
  }

  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}

export function formatServerTime(
  date: Date = new Date()
): string {
  return date.toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}
