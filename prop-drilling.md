# Prop Drilling Schema

All cart state lives in `App.tsx` (`useState`) and is drilled down two separate branches.

```mermaid
flowchart TD
    App["App<br/>owns state: cart (useState) + addToCart / removeFromCart callbacks"]

    App -->|"cart, removeFromCart"| Header
    App -->|"cart, addToCart, removeFromCart"| ProductsList

    Header["Header<br/>PASS-THROUGH (uses nothing)"] -->|"cart, removeFromCart"| Cart
    Cart["Cart<br/>consumes cart (length, list)"] -->|"product, removeFromCart"| CartItem["CartItem<br/>consumes removeFromCart ✓"]

    ProductsList["ProductsList<br/>PASS-THROUGH (uses nothing)"] -->|"cart, addToCart, removeFromCart"| ProductCard["ProductCard<br/>consumes all 3 ✓"]

    classDef owner fill:#d6e4ff,color:#1f2937,stroke:#4a6fa5
    classDef relay fill:#fff3bf,color:#1f2937,stroke:#e0a800
    classDef consumer fill:#d3f9d8,color:#1f2937,stroke:#2f9e44
    classDef terminal fill:#d3f9d8,color:#1f2937,stroke:#2f9e44
    class App owner
    class Header,ProductsList relay
    class Cart consumer
    class CartItem,ProductCard terminal
```

## Drill Depths

| Prop | Path | Hops | Finally consumed in |
|---|---|---|---|
| `removeFromCart` | App → Header → Cart → CartItem | **3** | `CartItem.tsx:23` |
| `removeFromCart` | App → ProductsList → ProductCard | 2 | `ProductCard.tsx:16` |
| `cart` | App → Header → Cart | 2 | `Cart.tsx:11,16,22` |
| `cart` | App → ProductsList → ProductCard | 2 | `ProductCard.tsx:33` |
| `addToCart` | App → ProductsList → ProductCard | 2 | `ProductCard.tsx:25` |

## Pure Relay Components

Components that accept props only to forward them:

- **`Header`** — forwards both `cart` and `removeFromCart` untouched (`Header.tsx:14`)
- **`ProductsList`** — forwards all three props untouched; it only uses its own local `products` state (`ProductsList.tsx:61-66`)

## Worst Offender

`removeFromCart` on the cart branch: it passes through **3 intermediate layers** (`Header` → `Cart`) before `CartItem` finally calls it.
