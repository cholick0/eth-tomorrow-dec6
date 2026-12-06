# ETH Tomorrow: Sharpest Price Call Wins $3

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/cholick0/eth-tomorrow-dec6/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/cholick0/eth-tomorrow-dec6/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

Entry for the make.fun bounty "ETH Tomorrow: Sharpest Price Call Wins $3": one short forecast for where ETH trades tomorrow, with the thesis behind it and the level at which the idea is wrong.

## The call

> ETH tomorrow (Mon 7 Dec): $1,465 — a short-covering bounce, not a reversal. Spot is ~$1,400 after Friday's flush to $1,300 cleared leveraged longs; ETH held $1,400 into the weekend (Sat close $1,413) instead of making a new low, so forced sellers are spent. Thin Sunday liquidity crowds shorts at the round number: breaking today's $1,424 high triggers stops into Monday's US and ETF reopen, lifting ETH toward $1,480 supply. Wrong on an hourly close below $1,357, Saturday's low, which reopens $1,300.

Spot reference at build time: ETH/USDT 1,399.87 (Binance via Finnhub, 2026-12-06 08:10:43 UTC).

## Run

Node 22, standard library only:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program writes `entry.txt` (UTF-8, at most 600 characters) into the output folder named by `MAKEFUN_OUTPUT_DIR` (default `/output`). It never creates or removes that folder.
