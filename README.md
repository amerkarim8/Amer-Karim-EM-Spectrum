# Amer Karim - The Electromagnetic Spectrum

The electromagnetic spectrum as a working page rather than a poster: type a wavelength and get the band
it belongs to, its frequency, what that band is used for and how it harms. Plus the whole spectrum as a
table with the wavelength range of each band.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The band a wavelength belongs to**: seven bands from radio waves down to gamma rays, each with its
  range in metres, its Arabic name, its uses and its danger. The bands are read longest first and a
  wavelength sitting exactly on a boundary belongs to the longer band, so 400 nm is the violet edge of
  visible light and 710 nm is already infrared. A first version tested the radio band's open upper limit
  first and answered "radio" for green light; the test caught it and the ranges are now explicit minimum
  and maximum pairs.
- **The frequency**: `c = f lambda` with `c = 3 x 10^8 m/s`, both ways, so a micrometre is 3 x 10^14 Hz
  and the round trip gives the wavelength back.
- **The description in one answer**: the band, the frequency, the uses and the danger together, which is
  what a revision question actually asks for.
- **The table**: all seven bands in order with the range of each written out.
- Refusals: a wavelength or frequency of zero or less, and a wavelength that falls in no band.

Photon energy `E = h f` is deliberately not here; it is on
[Amer-Karim-Modern-Physics](https://amerkarimhamdy.github.io/Amer-Karim-Modern-Physics/), and the page
links to it instead of repeating it.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the band table and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/em-spectrum.test.mjs` - the suite.

## License

MIT, Amer Karim.