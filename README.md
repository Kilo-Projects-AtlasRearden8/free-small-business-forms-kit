# Freebies Kit - Small Business Forms

Fillable, printable invoices, expense logs, receipt trackers, and basic accounting forms for small business owners. No account, no subscription, and no proprietary software required. Open any form in a web browser, fill in the blanks, and print or save as PDF.

Created and credited to **Asdale Dynamics, LLC**.

## What is included

| Form | File | Purpose |
|------|------|---------|
| Invoice | `forms/invoice.html` | Bill clients and track what you are owed |
| Expense Log | `forms/expense-log.html` | Log business expenses by month |
| Receipt Tracker | `forms/receipt-tracker.html` | Track and file receipts by month |
| Basic Accounting Form | `forms/basic-accounting.html` | Simple income and expense statement |

## Guides

| Guide | File |
|-------|------|
| Using Invoices | `docs/using-invoices.md` |
| Tracking Business Expenses | `docs/expense-tracking.md` |
| Tracking Receipts and Basic Accounting | `docs/receipt-tracking.md` |

## Usage

Open any form directly in your web browser. No install, no account, and no internet connection is needed after the page loads.

Copy and paste these commands:

```bash
# Open the invoice form in your default browser
open forms/invoice.html        # macOS
xdg-open forms/invoice.html    # Linux
start forms/invoice.html       # Windows

# Open the expense log
xdg-open forms/expense-log.html

# Open the receipt tracker
xdg-open forms/receipt-tracker.html

# Open the basic accounting form
xdg-open forms/basic-accounting.html
```

If you prefer, just double-click any `.html` file in the `forms/` folder and it will open in your browser.

### How to use a form

1. Open the HTML file in Chrome, Firefox, Safari, or Edge.
2. Fill in the blank fields.
3. Click **Print**, or choose **Save as PDF** from your printer menu.
4. File the printed or PDF form with your records.

All calculations are done by hand - the forms are blank worksheets you fill in, not automated spreadsheets.

## Running the tests

This kit includes a small offline test that verifies every form file exists and is valid HTML.

```bash
npm install
npm test
```

The test checks that all four form files are present and parseable, and reports `pass` or `fail`.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

See `LICENSE` for the full text.

## Credit

Created by **Asdale Dynamics, LLC** (Dylan Asdale, Indiana). Part of the Asdale Dynamics freebies and small-business tools collection. Not a substitute for professional accounting or tax advice.
