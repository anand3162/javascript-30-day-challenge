# Day 20: Safe Calculator

A small calculator that handles invalid input and division by zero without crashing.

## What it does

- `safeDivide(a, b)`: divides two numbers. Throws a `ValidationError` for division by zero, catches it, logs the message, and returns `null`.
- `safeSquareRoot(n)`: returns the square root. Throws a `ValidationError` for negative numbers, catches it, logs the message, and returns `null`.
- `parseNumberSafely(text)`: converts text to a number. Throws a `ValidationError` if the text is not a valid number, catches it, logs the message, and returns `null`.
- `calculate(operation, a, b)`: runs `safeDivide` for `"divide"` or `safeSquareRoot` for `"sqrt"`. Any other name prints a help message.

## Concepts practiced

- `try` / `catch` / `finally`
- `throw` with a clear message
- Custom error class: `class ValidationError extends Error {}`
- `Number.isNaN()` to check for invalid numbers
- Returning `null` for predictable failures

## How to run

```bash
node script.js
```