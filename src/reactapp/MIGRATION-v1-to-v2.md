# v1 to v2 migration

v2 is a breaking release. Use Node 20.19 or newer and replace CRA/Rewired commands with `npm start` (Vite) and `npm run build`. Production now targets modern browsers; IE11 and its polyfills are removed.

| v1 | v2 |
| --- | --- |
| `components/common/Button` props `click`, `disable` | `@/components/ui/button` props `onClick`, `disabled`, `variant`, `size` |
| legacy Card, Form, ToggleBox | `@/components/ui/*` primitives plus Formik adapters |
| `paymentMethods/customRenderers.js` | a `payment-renderer` descriptor entry |
| `shippingMethods/customRenderers.js` | a `shipping-renderer` descriptor entry |
| layout imports in `CheckoutForm` | descriptor-backed slot blocks |
| Git-clone integration scripts | `npx shadcn add` registry installs |

Install `@checkout/checkout-default` to materialize a default checkout. Add vendor files only below `src/checkout/extensions/<vendor>/<item>`, run `npm run extensions:generate`, review diffs, build, and commit the Magento assets.
