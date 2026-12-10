import { getTopCryptoAssets } from "@/lib/api/crypto";
import {
  formatCurrency,
  formatPercentage,
  formatServerTime,
} from "@/utils/formatters";
import MarketErrorState from "@/app/market/MarketErrorState";
import { CryptoApiError } from "@/lib/api/crypto";
import type { CryptoAsset } from "@/types/crypto";

export const dynamic = "force-dynamic";

export default async function MarketPage() {
  let assets: CryptoAsset[];
  try {
    assets = await getTopCryptoAssets();
  } catch (error) {
    if (!(error instanceof CryptoApiError)) {
      throw error;
    }

    console.error(
      "Market data request failed.",
      error.status ?? "network or response validation error"
    );
    return <MarketErrorState />;
  }

  const renderedAt = new Date();
  const serverTime = formatServerTime(renderedAt);

  return (
    <div className="space-y-8 sm:space-y-10">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
          Market overview
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Crypto Market
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Follow the latest available prices and 24-hour changes for the top
          crypto assets by market rank.
        </p>
      </header>

      <section
        aria-label="Server render time"
        className="rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6"
      >
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Server rendered at
          </p>
          <time
            dateTime={renderedAt.toISOString()}
            className="mt-1 block text-2xl font-bold tabular-nums tracking-tight text-blue-800"
          >
            {serverTime}
          </time>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:mt-0 sm:max-w-md sm:text-right">
          Refresh the page to request the latest available market data.
        </p>
      </section>

      {assets.length === 0 ? (
        <section
          aria-live="polite"
          className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"
        >
          <h2 className="text-lg font-semibold text-slate-900">
            No market data available.
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Market data is temporarily unavailable. Please refresh to try again.
          </p>
        </section>
      ) : (
        <section aria-labelledby="market-table-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                Ranked assets
              </p>
              <h2
                id="market-table-heading"
                className="mt-1 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl"
              >
                Top {assets.length} by rank
              </h2>
            </div>
            <p className="text-sm text-slate-500">Prices shown in USD</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Top crypto assets by rank with USD price and 24-hour change
              </caption>
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">#</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Asset</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Symbol</th>
                  <th scope="col" className="px-5 py-4 text-right font-semibold">Price (USD)</th>
                  <th scope="col" className="px-5 py-4 text-right font-semibold">24h Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {assets.map((asset) => {
                  const change = asset.quotes.USD.percent_change_24h;
                  const changeStyles =
                    change > 0
                      ? "bg-emerald-50 text-emerald-700"
                      : change < 0
                        ? "bg-rose-50 text-rose-700"
                        : "bg-gray-100 text-gray-700";

                  return (
                    <tr key={asset.id} className="transition-colors hover:bg-slate-50">
                      <th scope="row" className="px-5 py-4 text-sm font-semibold text-slate-500">
                        {asset.rank}
                      </th>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-slate-950">{asset.name}</span>
                      </td>
                      <td className="px-5 py-4 text-sm font-medium text-slate-600">
                        {asset.symbol}
                      </td>
                      <td className="px-5 py-4 text-right text-sm font-semibold tabular-nums text-slate-950">
                        {formatCurrency(asset.quotes.USD.price)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className={`inline-flex min-w-24 justify-center rounded-full px-3 py-1.5 text-sm font-semibold tabular-nums ${changeStyles}`}>
                          {formatPercentage(change)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <p className="text-sm text-slate-500">
        Market data provided by{" "}
        <a
          href="https://coinpaprika.com/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          CoinPaprika
        </a>
        .
      </p>
    </div>
  );
}
