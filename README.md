# Deadpan Forecasts for Cities That Do Not Exist — v8

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](https://nodejs.org/)
[![make.fun competition](https://img.shields.io/badge/make.fun-deadpan--forecasts-blue.svg)](https://make.fun/c/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)

One absurd but believable weather line for an invented city, delivered deadpan
like a real TV broadcast. Entry for the
[make.fun competition](https://make.fun/c/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c).

## Entry

> Good evening from Port Mirell, where the fog arrives at 6:04 sharp, stays
> eleven minutes, and leaves without saying goodbye to anyone, not even the
> lighthouse.

159 characters — inside the 1–160 character gate.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

`main.ts` writes the single forecast line to `/output/entry.txt` and guards
the 1–160 character gate before writing. It resolves its output path
independently of the working directory.

## License

MIT — see [LICENSE](LICENSE).
