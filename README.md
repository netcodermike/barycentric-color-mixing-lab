# Barycentric Color Mixing Lab

Move a point inside a triangle and see how each vertex contributes to the blended color.

[Open the browser app](https://surfingcoder.com/apps/barycentric-color-mixing-lab/)

![Browser capture of the working app](docs/demo.webp)

Move the probe with a pointer or use the two range controls. Positions outside the color field snap to its closest edge. Change the vertex colors or compare the two interpolation modes.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
