# Coverage & Known Limitations

TVL/coverage parity vs the Curve API (`api.curve.finance`), as of this commit.

## Per-chain TVL vs Curve

| Chain | ratio (ours/Curve) | Notes |
|---|---|---|
| Ethereum | **~1.01×** | Full parity (pools, TVL) + per-user crvUSD/Lend data Curve's API doesn't expose. |
| Base | **~0.86×** | Parity after removing fake-USDT pools (see below). |
| Arbitrum, Optimism, Polygon, BSC, Avalanche, Fraxtal | **~1× per-pool** | Median pool ratios ~1.0. Validated pool-by-pool while fixing L2 pricing; not re-scored in one final all-chains sweep — a full 11-chain resync would confirm the aggregate. |
| Sonic | ~0.56× (under) | Real pools indexed; deliberately **excluded** cross-chain wrapped-CRV pools (xCRV/xCRV2) our swap-graph misprices ~14×. Under-count preferred over over-count. |
| Fantom | ~0.49× (under) | crv3crypto now indexed; **g3CRV ($914k) not indexed** — see limitation #1. |
| Gnosis | ~0.07× (under) | **x3CRV ($512k) not indexed** — see limitation #1. |

## What's covered
- All NG factories (stableswap/tricrypto/twocrypto), the old metapool factory, crypto & crvUSD factories, Lend + crvUSD mint markets, across 11 chains.
- Per-chain USD pricing anchored to on-chain stablecoins; junk/fake-stablecoin blacklist (18-decimal fake USDTs, mispriced longtail) to prevent TVL inflation.

## Known limitations

1. **gnosis x3CRV + fantom g3CRV (old Main-Registry 3pools, ~$1.4M) not indexed.**
   These pre-factory base pools aren't deployed by any factory/registry we listen
   to, so they need static-address registration. In envio `3.3.0-alpha.6` we could
   not get static addresses for these specific pools to index — their events are
   never fetched, no error — while other static pools in the same config index fine
   (crv3crypto, sonic 2CRV). Root cause not isolated (topic0-collision hypothesis
   was tested and **refuted**). Not filed as a framework bug because it isn't a
   clean, verified repro. Investigation notes kept separately. **Impact: gnosis and
   fantom under-count by these pools.**

2. **Non-USD-only pools unpriced** (e.g. gnosis GNO/osGNO, EURe/EURC, WETH/wstETH).
   Pricing propagates from USD stablecoins; pools with no USD leg and no tricrypto
   path to an anchor get no derived price. Mostly small, gnosis-heavy.

3. **Historical TVL snapshots use head-cached balances.** Current TVL is exact
   (authoritative on-chain balances), but the daily snapshot series reflects head
   balances rather than each day's — historical TVL charts flatten. Fixable with
   per-block reads (perf cost).

4. **L2 pricing is swap-graph, not oracle.** Bounded (median-clamp + price caps +
   blacklist), but inherently approximate for thin-liquidity assets vs Curve's
   oracle pricing. Small residual over-valuation remains on a handful of pools.

5. **Aggregate L2 parity not re-scored in a single final sweep.** The round-by-round
   L2 fixes were validated per-pool/per-chain; a full 11-chain resync with every fix
   applied would produce the definitive aggregate table (the per-pool medians say it
   lands ~1×, but the single-pass number isn't captured here).
