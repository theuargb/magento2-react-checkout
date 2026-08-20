# Checkout v2 extensions

An extension is an installed source directory at `src/checkout/extensions/<vendor>/<item>` with a `checkout-extension.json`. It exports a default component. Slot components receive no business props; they use the version-coupled direct imports in `@hyva/react-checkout/*`.

The only slots are `checkout.top`, `checkout.main`, `checkout.sidebar`, `checkout.bottom`, and `checkout.overlay`. Entries are ordered numerically, then by extension ID. Payment renderers receive `{ method, selected, actions }`; shipping renderers receive the same shape.

`id`, entry `id`, and `source` are permanent identifiers. See `checkout-extension.schema.json`. A replacement names one entry in `replaces`; it removes that one target and inherits its slot and order unless they are supplied.

Use standard shadcn review semantics for source updates:

```sh
npx shadcn@latest add @checkout/checkout-default --overwrite
npx shadcn@latest add @vendor/order-note --diff
```

For a tagged GitHub registry, configure `@checkout` with a tag in `components.json`, then review `--diff` before `--overwrite`. Installed files are merchant-owned; checkout does not perform automatic merges.
