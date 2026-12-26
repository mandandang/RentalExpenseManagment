# RentReconcile EU

A prototype for landlords who rent to flatmates. It splits utility bills fairly and matches
incoming payments to rent and bills.

**Live demo:** https://elated-pathway-256212.web.app. Sign in with Google and the app opens with
fictional sample data in your own private area. Please don't enter real tenant or bank details.

## What it does

- **Splits bills by days of stay.** Each flatmate pays for the days they lived there, taking
  move-in dates, move-out dates and absences into account. Rounding differences are assigned, so
  the shares always add up to the bill.
- **Reads bill PDFs.** Proposes the total, period, due date and category for you to check.
- **Matches payments.** Compares the payment reference, sender name and amount with open bills
  and rent. Unclear cases, such as a parent paying for a tenant, are left for manual review.
- **Prepares WhatsApp messages** with each tenant's share. You review and send them yourself.
- **Tracks owner costs** such as mortgage payments and building fees.

## What is simulated or limited

- **There is no real bank connection.** Balances and transactions are sample data, and incoming
  payments are simulated. The ING, Revolut and PSD2 screens show how it could work.
- PDF reading uses text patterns, not AI. It cannot read scanned documents and may miss values
  in some PDFs.
- There are no automated tests in this repository yet.

## How data is protected

- Records are stored in Firestore under `/landlords/{uid}/...`.
- [`firestore.rules`](firestore.rules) lets only that signed-in user read or change them.
  Anonymous access and every other path are denied.
- The app loads and saves data only after sign-in.
- The Firebase settings in `firebase-applet-config.json` are public by design. The rules protect
  the data, not the API key.
- A copy of your records is also kept in your browser, and stays there after you lock the app.

## Technology

React, TypeScript, Vite, Tailwind CSS, Firebase Authentication, Cloud Firestore and Firebase
Hosting. The first version was built with Google AI Studio.

## Run it locally

You need [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Then open http://localhost:3000. This uses the Firebase project in
`firebase-applet-config.json`. To use your own, replace that file, enable Google sign-in and
publish `firestore.rules` in your project.

Check the types with `bun run lint`, and create a production build with `bun run build`.

## Where to look in the code

| File | What it holds |
|---|---|
| `src/utils/reconciliationEngine.ts` | Bill splitting and payment matching |
| `src/utils/pdfInvoiceParser.ts` | Reading values from bills |
| `src/services/firestoreService.ts` | Loading and saving each landlord's records |
| `src/data/initialData.ts` | The fictional sample data |
