import type { CryptoAsset } from "@/types/crypto";

const API_BASE_URL = (
  process.env.CRYPTO_API_URL ?? "https://api.coinpaprika.com/v1"
).replace(/\/+$/, "");

export class CryptoApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number
  ) {
    super(message);
    this.name = "CryptoApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRankedRecord(
  value: unknown
): value is Record<string, unknown> & { rank: number } {
  return (
    isRecord(value) &&
    typeof value.rank === "number" &&
    Number.isSafeInteger(value.rank) &&
    value.rank > 0
  );
}

function isCryptoAsset(value: unknown): value is CryptoAsset {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    value.id.length === 0 ||
    typeof value.name !== "string" ||
    value.name.length === 0 ||
    typeof value.symbol !== "string" ||
    value.symbol.length === 0 ||
    typeof value.rank !== "number" ||
    !Number.isSafeInteger(value.rank) ||
    value.rank <= 0 ||
    !isRecord(value.quotes) ||
    !isRecord(value.quotes.USD)
  ) {
    return false;
  }

  const quote = value.quotes.USD;
  return (
    typeof quote.price === "number" &&
    Number.isFinite(quote.price) &&
    quote.price >= 0 &&
    typeof quote.market_cap === "number" &&
    Number.isFinite(quote.market_cap) &&
    quote.market_cap >= 0 &&
    typeof quote.percent_change_24h === "number" &&
    Number.isFinite(quote.percent_change_24h)
  );
}

export async function getTopCryptoAssets(): Promise<CryptoAsset[]> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/tickers`, {
      cache: "no-store",
    });
  } catch {
    throw new CryptoApiError("Unable to connect to the crypto market API.");
  }

  if (!response.ok) {
    throw new CryptoApiError(
      `Crypto market API request failed with status ${response.status}.`,
      response.status
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new CryptoApiError("Crypto market API returned invalid JSON.");
  }

  if (!Array.isArray(payload)) {
    throw new CryptoApiError("Crypto market API returned an invalid response.");
  }

  if (!payload.every(isRecord)) {
    throw new CryptoApiError("Crypto market API returned invalid asset data.");
  }

  const rankedAssets = payload
    .filter(isRankedRecord)
    .sort((first, second) => first.rank - second.rank)
    .slice(0, 10);

  return rankedAssets.map((asset) => {
    if (!isCryptoAsset(asset)) {
      throw new CryptoApiError(
        "Crypto market API returned incomplete quote data."
      );
    }

    return asset;
  });
}
