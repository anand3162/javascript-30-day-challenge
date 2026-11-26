# Day 19 – Mini Sales Dashboard

A console-based dashboard that analyzes a list of sales records using chained array methods.

## Features

- **Total Revenue** – sum of all sales
- **Revenue per Region** – total sales for any given region
- **Highest Sale** – the single largest sale record
- **Threshold Filter** – sales above a chosen amount
- **Group By** – reusable `groupBy(array, keyFn)` that groups records by any key
- **Average Sale** – mean sale amount across all records

## Concepts Practiced

- Higher order functions (passing functions as arguments)
- `filter()`, `map()`, and `reduce()` chained for data analysis
- Using `reduce()` to track a running total or a "best so far" value
- Ternary operator for compact comparisons
- Building grouped objects with dynamic keys (`grouped[key]`)
- Writing reusable utilities with a key function parameter

## How to Run

Run `node script.js` in the terminal, or open `index.html` and check the browser console.

## Files

├── index.html   # Page shell
├── style.css    # Basic page styles
└── script.js    # Sales data and analysis functions