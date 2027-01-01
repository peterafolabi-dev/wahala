# Wahala

Fruit sodas from Nigeria: agbalumo, zobo, and lime with a little scotch bonnet. A brand in progress, from the can to the checkout. Designed and built by Afolabi Peter. The drinks are not on sale yet and orders are tests.

**Live:** https://drink-wahala.vercel.app

![A can of Wahala with agbalumo around it](src/og.jpg)

## What it does

- Shows each can in 3D. Drag it to turn it, or switch the flavor
- Explains each flavor: taste, ingredients and what to eat with it
- Builds a box of six in any mix, with delivery prices by Lagos area
- Works out cans and cartons for weddings, parties, offices and shops
- Tracks an order, and gives the owner a page to follow orders, money and cans sold

## Built with

JavaScript, three.js, esbuild, Vercel Functions, a private Vercel Blob store, and Paystack in test mode.

Prices are worked out on the server, so a changed page cannot change a total. Only Paystack test keys are accepted.

## Run it

```
npm install
npm run build   # makes dist/index.html
npm test
```

## Settings

| Name | What it is for |
| --- | --- |
| `BLOB_READ_WRITE_TOKEN` | Where orders are kept. Ordering stays closed without it. |
| `OWNER_PASSWORD` | Opens the owner's page. At least 10 characters. |
