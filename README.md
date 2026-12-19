# US Stock Dashboard

A standalone, GitHub Pages-ready version of my US stock market dashboard.

## What it shows

- SPY, QQQ, DIA, and IWM
- Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta, and Tesla
- Technology, financial, and energy sector ETFs
- Price, daily percentage change, open, high, low, and previous close
- Automatic refresh every minute

## Data source and API key

Quotes come from Finnhub. Each visitor pastes their own Finnhub API key into the page; it is stored only in that browser's `localStorage` and is never committed to this repository. Quote timeliness depends on the visitor's Finnhub plan and market hours.

## Run locally

Open `index.html`, paste a Finnhub key, and choose **Save & load**.

## Scope

This repository is the portable public version. My original hosted dashboard also has server-side hourly briefings, macro data, and analysis; that private/server component and my personal API key are not included here.

## Tech

HTML, CSS, and vanilla JavaScript.
