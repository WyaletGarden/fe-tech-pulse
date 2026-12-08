export interface CryptoQuote {
  price: number;
  market_cap: number;
  percent_change_24h: number;
}

export interface CryptoAsset {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  quotes: {
    USD: CryptoQuote;
  };
}

export type CryptoResponse = CryptoAsset[];