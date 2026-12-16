---
id: 1066
name: Connect to Aster
slug: connect-to-aster
description: >-
  Connect your Aster wallet to Gainium to run DCA, Grid and Combo bots on Aster
  spot and perpetuals. One connection covers both markets. Gainium trades
  through an API wallet your wallet approves, so it can never withdraw your
  funds.
createdAt: '2026-12-14T00:00:00.000Z'
updatedAt: '2026-12-16T00:00:00.000Z'
publishedAt: '2026-12-16T00:00:00.000Z'
locale: en
categories:
  - exchanges-apis
difficulty: beginner
tags:
  - aster
  - exchange
  - web3
tldr: >-
  Join the Aster beta in Settings → Beta Programs. Then open Exchanges, pick Aster Spot & Futures, choose Free or Regular and click
  Connect Web3 Wallet. Your wallet approves one Gainium API wallet that trades
  both Aster spot and Aster perpetuals. Regular asks for one wallet prompt. Free
  asks for two and also approves the builder fee (0.07% on spot, 0.045% on
  futures), and your bots use no credits. The API wallet can trade but cannot withdraw, and it is valid for
  360 days. EVM wallets only.
---

You connect Aster with your Web3 wallet. There are no API keys to copy. Your wallet approves a Gainium **API wallet** that can place and cancel orders on your Aster spot and futures accounts. It cannot withdraw or transfer your funds.

Gainium supports **Aster spot** and **Aster perpetuals** (USDⓈ-margined futures). You can run DCA, Grid and Combo bots on both, paper trade them and backtest them. Pick **Aster Spot & Futures** and one connection covers both markets: you don't connect spot and futures separately. Aster is available on Gainium cloud only for now: the self-hosted edition does not support it yet.

**Beta:** Aster is in beta on Gainium Cloud. Join from [**Settings → Beta Programs**](https://app.gainium.io/settings/beta-programs): open the **Aster** card and click **Join beta**. Aster then shows in the exchange list. Beta testers trade live, not only in paper trading. You can leave the beta from the same page; your connections and bots keep running.

## Before you start

1. **Create your Aster account** through [our Aster link](https://www.asterdex.com/en/referral/vlaClr) and connect the wallet you will use with Gainium.
2. **Deposit funds** on Aster. Gainium can't connect a wallet that has never deposited on Aster. Spot bots trade from your Aster spot account and futures bots from your futures account; you move funds between the two on Aster.
3. **Use an EVM wallet** such as MetaMask, Bitget Wallet or OKX Wallet. Solana wallets are not supported yet.

You don't need to switch networks. Your wallet signs on whatever network it is on.

## Connect your wallet

1. In Gainium, open **Exchanges** and click **Add Exchange**.
2. Choose **Aster Spot & Futures**. You can also pick only Aster futures; you can add spot to that connection later.
3. Under **Integration type**, choose one:
   - **Free (approve builder fees)**: a builder fee is added to your Aster orders, **0.07% on spot** and **0.045% on futures**, and your bots on Aster use no credits. See [Unlimited trading on Aster](https://gainium.io/help/unlimited-trading-aster).
   - **Regular (for paid users only)**: no builder fee. Bots on Aster use credits from your plan.
4. Click **Connect Web3 Wallet** and pick your wallet.
5. Sign the prompts in your wallet:
   - **Regular: one prompt.** **Approve agent** creates the Gainium API wallet.
   - **Free: two prompts.**
     1. **Approve builder**: allows the 0.045% builder fee on futures.
     2. **Approve agent**: creates the Gainium API wallet. When your pick includes spot, this same prompt also approves the 0.07% builder fee on spot.

   The API wallet is always allowed to trade both spot and futures. On the Free integration, if Aster did not record the spot fee from the second prompt, your wallet shows a **third prompt** that approves it on its own.
6. Wait for the green check. Gainium checks with Aster that the API wallet and, on the Free integration, the builder fee for each market you picked were approved, then saves the connection and shows your balances.

A Free connection to Aster futures only approves only the futures fee. If you add spot to it later, your wallet is asked to approve the spot fee then.

Signing costs no gas and moves no funds. If you close the wallet window or reject a request, nothing is saved; click **Connect Web3 Wallet** again.

## Already have an API wallet on Aster?

On the **Regular** integration you can paste an API wallet you created on Aster yourself:

- **Wallet**: your **main wallet address**, the one that holds your funds. Not the API wallet's address.
- **Private key**: the **API wallet's private key**. Never your main wallet's key.

The Free integration always goes through **Connect Web3 Wallet**, because your wallet has to sign the builder approval.

## How long the connection lasts

The Gainium API wallet is valid for **360 days**. Before it runs out, Gainium tells you and shows a **Renew wallet** button on the connection. Renewing takes one signature. See [Renew your Aster API wallet](https://gainium.io/help/aster-api-wallet-renewal).

## If something goes wrong

- **"Deposit to your Aster account first, then connect again"**: the wallet has never deposited on Aster. Deposit on Aster, then connect again.
- **Only one market's builder fee went through**: Aster can accept part of an approval. Gainium reads the approvals back after you sign and asks for the missing spot fee in a third prompt. If you reject it, click **Connect Web3 Wallet** again and sign every prompt.
- **The wallet you connected is not the one you use on Aster**: switch accounts in your wallet and click **Connect Web3 Wallet** again.
- **You connected the same wallet twice**: Aster keeps one Gainium API wallet per wallet. Connecting again moves your other Aster connections from that wallet to the new API wallet, so they keep trading.
