---
id: 1069
name: Reporting a security issue
slug: reporting-security-issues
description: >-
  How to report a security vulnerability in Gainium privately: where to send
  it, what to include, what is in scope, and how we handle your report.
createdAt: '2026-12-20T00:00:00.000Z'
updatedAt: '2026-12-20T00:00:00.000Z'
publishedAt: '2026-12-20T00:00:00.000Z'
locale: en
categories:
  - platform
  - account-management
difficulty: advanced
tags:
  - security
  - vulnerability
  - disclosure
tldr: >-
  Email security issues to security@gainium.io. Never post them on the forum,
  in a GitHub issue or on social media. Include the steps to reproduce, the
  affected account or bot ids, and what an attacker could do. We confirm
  receipt within 5 business days, keep you updated while we fix it, and agree
  a disclosure date with you. Test only against your own account.
---

If you find a security vulnerability in Gainium, email it to **[security@gainium.io](mailto:security@gainium.io)**. Do not post it on the forum, in a GitHub issue, in Discord or on social media. A public post shows the weakness to everyone before it is fixed, including people who would use it against other traders.

A machine-readable version of this policy is at [gainium.io/.well-known/security.txt](https://gainium.io/.well-known/security.txt).

## What is in scope

- The Gainium cloud app at app.gainium.io, including bots, deals, the trading terminal and paper trading.
- The Gainium API at api.gainium.io, the Gainium MCP server and the webhook endpoints.
- The self-hosted Docker images and the public `Gainium/*-sh` and `Gainium/docker-sh` repositories on GitHub.
- The community forum at community.gainium.io and the website at gainium.io.

Out of scope: bugs in an exchange's own API or website, missing security headers with no demonstrated impact, rate limits, and reports that need a stolen device or a compromised email account. Report ordinary bugs on the [community forum](https://community.gainium.io) as usual.

## What to include

- The steps to reproduce the issue, in order.
- The affected URL, API endpoint or Docker image and version.
- Your Gainium account email, and any bot, deal or order ids involved.
- What an attacker could do with it: read another user's data, place orders, take over an account, read API keys.
- A proof of concept, if you have one: a script, a request or a screen recording.

One clear report with a working reproduction is worth more than a list of possible issues. If you used an AI tool to find or write up the issue, check the finding yourself before you send it. We triage AI-generated reports that have no reproduction last.

## Rules for testing

- Test only against your own Gainium account, your own bots and your own exchange API keys. Use paper trading where you can.
- Never access, change or delete another user's data, and never place orders or move funds in an account that is not yours.
- Do not run denial-of-service tests, spam, or automated scans that put load on our servers or the exchanges.
- Stop as soon as you have shown the issue. Do not keep any user data you came across.

If your report has to include another user's data to show the problem, send it anyway. We delete that data once the issue is triaged.

## What happens after you report

1. We confirm we received your report within 5 business days.
2. We reproduce the issue and tell you whether we accept it.
3. We keep you updated while we fix it.
4. We agree a disclosure date with you once the fix is live. Please keep the issue private until then.

We do not run a paid bug bounty. We thank every valid report personally.

## Safe harbour

If you follow this policy in good faith, we will not take legal action against you or ask anyone else to, and we will not suspend your account for the research. If you are unsure whether something is allowed, email us before you test it.
