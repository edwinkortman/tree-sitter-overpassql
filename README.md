# tree-sitter-overpassql

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for [OverpassQL](https://wiki.openstreetmap.org/wiki/Overpass_API/Overpass_QL) — the query language of the OpenStreetMap [Overpass API](https://overpass-api.de/).

## Coverage

- Query types: `node`, `way`, `relation`/`rel`, `nwr`, `nw`, `nr`, `wr`, `area`, `derived`, `is_in`, `timeline`
- Tag filters: `[k]`, `[k=v]`, `[k!=v]`, `[k~"re"]`, `[!k]`, `["k"="v"]`, `[~"k"~"v"]`
- Spatial filters: `(bbox)`, `around:`, `area`, `poly:`, `id:`, `pivot`, `newer:`, `user`/`uid`
- Unions, differences, recursion (`>`, `<`, `>>`, `<<`)
- Settings blocks (`[out:json][timeout:25];`), set assignment (`->.name`) and input sets (`.name`)
- Output statements (`out body geom qt;`), block statements (`foreach`, `if`, `for`, `make`, `convert`, …)
- `//` line and `/* … */` block comments, single- and double-quoted strings with escapes

## Usage

```bash
npm install
npx tree-sitter generate     # regenerate src/ from grammar.js
npx tree-sitter test         # run the corpus tests
npx tree-sitter parse query.overpassql
```

`queries/highlights.scm` provides editor-agnostic highlight captures.

## Editor integrations

- **Zed:** [overpassql-zed-extension](https://github.com/edwinkortman/overpassql-zed-extension)

## License

[MIT](LICENSE)
