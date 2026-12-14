---
id: 1066
name: Connect to Aster
slug: connect-to-aster
description: >-
  Connect your Aster wallet to Gainium to run DCA, Grid and Combo bots on Aster
  perpetuals. Gainium trades through an API wallet your wallet approves, so it
  can never withdraw your funds.
createdAt: '2026-12-14T00:00:00.000Z'
updatedAt: '2026-12-14T00:00:00.000Z'
publishedAt: '2026-12-14T00:00:00.000Z'
locale: en
categories:
  - exchanges-apis
difficulty: beginner
tags:
  - aster
  - exchange
  - web3
tldr: >-
  Open Exchanges, pick Aster, choose Free or Regular and click Connect Web3
  Wallet. Your wallet signs one approval for a Gainium API wallet. On the Free
  plan it signs a second one for the 0.045% builder fee, and your bots use no
  credits. The API wallet can trade but cannot withdraw, and it is valid for
  360 days. Gainium supports Aster perpetuals and EVM wallets.
---

You connect Aster with your Web3 wallet. There are no API keys to copy. Your wallet approves a Gainium **API wallet** that can place and cancel orders on your Aster futures account. It cannot withdraw or transfer your funds.

Gainium supports **Aster perpetuals** (USDⓈ-margined futures). You can run DCA, Grid and Combo bots on them, paper trade them and backtest them. Aster is available on Gainium cloud only for now: the self-hosted edition does not support it yet.

## Before you start

1. **Create your Aster account** through [our Aster link](https://www.asterdex.com/en/referral/vlaClr) and connect the wallet you will use with Gainium.
2. **Deposit funds** to your Aster futures account. Gainium can't connect a wallet that has never deposited on Aster.
3. **Use an EVM wallet** such as MetaMask, Bitget Wallet or OKX Wallet. Solana wallets are not supported yet.

You don't need to switch networks. Your wallet signs on whatever network it is on.

## Connect your wallet

1. In Gainium, open **Exchanges** and click **Add Exchange**.
2. Choose **Aster**.
3. Under **Integration type**, choose one:
   - **Free (approve builder fees)**: a 0.045% builder fee is added to your Aster orders, and your bots on Aster use no credits. See [Unlimited trading on Aster](https://gainium.io/help/unlimited-trading-aster).
   - **Regular (for paid users only)**: no builder fee. Bots on Aster use credits from your plan.
4. Click **Connect Web3 Wallet** and pick your wallet.
5. Sign the requests in your wallet:
   - **Approve agent**: creates the Gainium API wallet. Every plan signs this one.
   - **Approve builder**: allows the 0.045% builder fee. Only the Free integration asks for it.
6. Wait for the green check. Gainium saves the connection and shows your balance.

Signing costs no gas and moves no funds. If you close the wallet window or reject a request, nothing is saved; click **Connect Web3 Wallet** again.

## Already have an API wallet on Aster?

On the **Regular** integration you can paste an API wallet you created on Aster yourself:

- **Wallet**: your **main wallet address**, the one that holds your funds. Not the API wallet's address.
- **Private key**: the **API wallet's private key**. Never your main wallet's key.

The Free integration always goes through **Connect Web3 Wallet**, because your wallet has to sign the builder approval.

## How long the connection lasts

The Gainium API wallet is valid for **360 days**. Before it runs out, Gainium tells you and shows a **Renew wallet** button on the connection. Renewing takes one signature. See [Renew your Aster API wallet](https://gainium.io/help/aster-api-wallet-renewal).

## If something goes wrong

- **"Deposit to your Aster account first, then connect again"**: the wallet has no Aster futures account yet. Deposit on Aster, then connect again.
- **The wallet you connected is not the one you use on Aster**: switch accounts in your wallet and click **Connect Web3 Wallet** again.
- **You connected the same wallet twice**: Aster keeps one Gainium API wallet per wallet. Connecting again moves your other Aster connections from that wallet to the new API wallet, so they keep trading.
