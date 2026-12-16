import { getTopCryptoAssets, CryptoApiError } from "@/lib/api/crypto";
import type { CryptoAsset } from "@/types/crypto";
import {
  formatCurrency,
  formatPercentage,
  formatServerTime,
} from "@/utils/formatters";
import MarketErrorState from "@/components/features/MarketErrorState";
import Icon from "@/components/ui/Icon";

export const dynamic = "force-dynamic";

export default async function MarketPage() {
  let assets: CryptoAsset[];
  try {
    assets = await getTopCryptoAssets();
  } catch (error) {
    if (!(error instanceof CryptoApiError)) throw error;

    console.error(
      "Market data request failed.",
      error.status ?? "network or response validation error",
    );
    return <MarketErrorState />;
  }

  const renderedAt = new Date();
  const serverTime = formatServerTime(renderedAt);

  return (
    <div className="space-y-space-xl">
      <header className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
        <div>
          <p className="text-label-sm font-semibold uppercase text-primary">
            Market overview
          </p>
          <h1 className="mt-space-xs text-headline-lg-mobile text-on-surface sm:text-headline-lg">
            Crypto Market
          </h1>
          <p className="mt-space-sm max-w-2xl text-body-md text-on-surface-variant">
            The latest available prices and 24-hour changes for the
            highest-ranked crypto assets.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-space-lg gap-y-space-xs text-label-sm text-on-surface-variant md:justify-end">
          <p>
            Last updated{" "}
            <time
              dateTime={renderedAt.toISOString()}
              className="font-semibold tabular-nums text-on-surface"
            >
              {serverTime}
            </time>
          </p>
          <p>
            Data source:{" "}
            <span className="font-semibold text-on-surface">CoinPaprika</span>
          </p>
        </div>
      </header>

      {assets.length === 0 ? (
        <section
          aria-live="polite"
          className="rounded-card border border-outline-variant bg-surface-container-lowest px-space-lg py-12 text-center"
        >
          <Icon
            name="search"
            className="mx-auto mb-space-md h-8 w-8 text-outline"
          />
          <h2 className="text-headline-sm text-on-surface">
            No market data available
          </h2>
          <p className="mt-space-xs text-body-sm text-on-surface-variant">
            Market data is temporarily unavailable. Please refresh to try again.
          </p>
        </section>
      ) : (
        <section aria-labelledby="market-table-heading">
          <div className="mb-space-md flex flex-wrap items-end justify-between gap-space-sm">
            <div>
              <p className="text-label-sm font-semibold uppercase text-primary">
                Ranked assets
              </p>
              <h2
                id="market-table-heading"
                className="mt-space-xs text-headline-md text-on-surface"
              >
                Top {assets.length} by rank
              </h2>
            </div>
            <p className="text-label-sm text-on-surface-variant">
              Prices shown in USD
            </p>
          </div>

          <div className="overflow-x-auto rounded-card border border-outline-variant bg-surface-container-lowest">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Top crypto assets by rank with USD price and 24-hour change
              </caption>
              <thead className="bg-surface-container-low text-label-sm uppercase text-on-surface-variant">
                <tr className="border-b border-outline-variant">
                  <th
                    scope="col"
                    className="w-20 px-space-lg py-space-md font-semibold"
                  >
                    Rank
                  </th>
                  <th
                    scope="col"
                    className="px-space-lg py-space-md font-semibold"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="w-32 px-space-lg py-space-md font-semibold"
                  >
                    Symbol
                  </th>
                  <th
                    scope="col"
                    className="px-space-lg py-space-md text-right font-semibold"
                  >
                    USD Price
                  </th>
                  <th
                    scope="col"
                    className="px-space-lg py-space-md text-right font-semibold"
                  >
                    24h Change
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {assets.map((asset) => {
                  const change = asset.quotes.USD.percent_change_24h;
                  const changeColor =
                    change > 0
                      ? "text-primary"
                      : change < 0
                        ? "text-error"
                        : "text-on-surface-variant";

                  return (
                    <tr
                      key={asset.id}
                      className="transition-colors hover:bg-surface-container-low/70"
                    >
                      <th
                        scope="row"
                        className="px-space-lg py-space-md text-body-sm font-medium tabular-nums text-on-surface-variant"
                      >
                        {asset.rank}
                      </th>
                      <td className="px-space-lg py-space-md text-title-md text-on-surface">
                        {asset.name}
                      </td>
                      <td className="px-space-lg py-space-md text-label-md text-on-surface-variant">
                        {asset.symbol}
                      </td>
                      <td className="px-space-lg py-space-md text-right text-body-sm tabular-nums text-on-surface">
                        {formatCurrency(asset.quotes.USD.price)}
                      </td>
                      <td
                        className={`px-space-lg py-space-md text-right text-body-sm font-medium tabular-nums ${changeColor}`}
                      >
                        {formatPercentage(change)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
