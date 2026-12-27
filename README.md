# WAHALA. Trouble in a can.

A concept drink brand, from the can to the checkout. Designed and built by Afolabi Peter. The drink is not on sale and orders are tests.

**Live:** https://drink-wahala.vercel.app

![A WAHALA can among flying agbalumo](src/og.jpg)

## What it does

- Opens like a fridge, onto a 3D can you can drag and shake until it bursts into the next flavour
- Tells each flavour's story as you scroll, with a page for Agbalumo, Zobo and Ata Rodo
- Lets you drive a danfo through an endless 3D Lagos street, picking up cans and dodging goats, potholes and trailers
- Lets you design your own can in 3D, make a poster of it, and send it to a friend as a link
- Plays its own advert, filmed live in the 3D street, with a jingle made in code
- Has five print posters and a QR code on the back of every can, all pointing at the live site
- Has a short taste test, a six-can box, delivery prices by Lagos area, and order tracking
- Has an owner's desk to follow orders, money and cans sold
- Makes every sound in the browser, with no audio files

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
| `OWNER_PASSWORD` | Opens the owner's desk. At least 10 characters. |
| `PAYSTACK_SECRET_KEY` | Optional. A test key only. |
