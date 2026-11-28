# DESIGN.md

## 1. Scope

Mandatory for all frontend work in `src/`.

Reference pages:
- Product page: `src/app/products/[slug]/page.tsx` with `src/features/product/Configurator.tsx`
- Cart: `src/app/cart/page.tsx` with `src/features/cart/CartView.tsx`

When this file and those pages disagree, the pages win and this file gets fixed. For what a component accepts today, its source file wins.

Conflict rule: if a request conflicts with this system, stop, explain the conflict, propose the smallest change, then build.

## 2. Look

Riso-printed zine on soft white paper. The subject is printed keepsakes, so the site looks printed.

- Soft white canvas (`paper`) with white sheets (`sheet`) for panels and forms. Carbon black (`ink`) for text.
- Inks: `pink` (blush rose) is the brand ink: the riso offset, link underlines, the hover shadow, pegs, the stars in the band. `berry` (dark raspberry) carries buttons, selected states, the wordmark, the product band (with `blush` text), the closing headline, small accent text and link hover. `jet` (jet black) is the footer and dark surfaces. `candy` (baby pink) is tape and text selection.
- Pastel surfaces that products sit on, one per section, never mixed inside one: `blush` (shelf, product and combo builder stages, empty states), `icy` (hero stage), `petal` (closing call to action), and `thistle`/`sky`/`petal` cycling on combo cards via `comboTints`.
- The footer is a magazine back cover: taped polaroids on the top edge, full masthead, colophon line and barcode.
- Bodoni Moda (display, often italic) for headings, prices and mastheads. Familjen Grotesk for everything else.
- Products are drawn as real objects (covers, polaroids, mugs, frames) on a blush slab, never as identical grey cards.
- The riso misregistration (`riso` utility) is the signature effect. Use it on the wordmark, headlines, mastheads and big numerals only. Pink second ink by default; set `[--riso:var(--color-berry)]` to invert it on pink text.
- Motion is allowed only where it reads as paper being handled: the hero load sequence (`animate-rise`, `animate-register`), `Reveal` on scroll, `Marquee` bands, one quiet lift on `ProductArt` hover (`-translate-y-1.5`; needs a `group` ancestor), the polaroid fan spreading, the magic mug revealing its photo, the primary button lift with `shadow-riso`, the phone menu dropping in (`animate-menu-in`) with its three-line button folding into a cross, and FAQ answers sliding open (`disclosure`, see section 6). Use the `animate-*` tokens and `ease-paper`; don't write new keyframes inline.
- Objects rest on something or are fixed to it: home template covers stand upright on a wooden picture ledge (`src/features/home/TemplateShelf.tsx`) and lift off it on hover. Footer polaroids are taped. No hanging, swaying, free-floating, spinning, 3D-flipping or parallax objects.
- Nested hover: a `group` inside another `group` must use a named group (`group/marquee` in `Marquee`), or the outer hover fires every child.
- Big display type that wraps to more than one line (`text-3xl` and up, italic especially) adds `leading-tight`: the token line heights are set for one line, and Bodoni's long descenders and ascenders touch across lines without it.
- Home "How it works": six steps as taped prints (the footer polaroid build: `bg-sheet` frame, `shadow-print`, `candy` tape, small static tilt) on a `blush` slab, each with a `petal` picture holding a riso numeral, a small drawn scene (`StepArt`: template covers, a phone paying, a phone uploading, a spread being laid out, a preview chat, a labelled parcel) and a pill saying whose step it is (`Your step` / `Our step`). On `lg` they run as a 2×3 snake (row two right to left via explicit `col-start`/`row-start`, so each berry arrow points at the next print; DOM order stays 1–6); below that one column with down arrows. Step copy states only what the FAQ and policies already promise.
- Radius follows role: `print` for paper, `field` for inputs, `panel` for boxes, `slab` for product surfaces, `control` for pills.
- Icons are our own, drawn by hand in `src/components/ds/icons.tsx`. One style for all: 24×24 grid, line only, 1.8 stroke, rounded ends, coloured by the surrounding text (`currentColor`). The only per-use setting is `size` (default 16; 18 on large buttons, 20–26 in tiles). They are `aria-hidden`: pair each with visible text or an `aria-label`. Use them on buttons and links that act or go somewhere (trailing `ArrowRightIcon` on quiet links), section headings that name a policy or step, contact lines, notices and the phone menu. Not in the desktop nav, which stays text only.

Never:
- Glass or `backdrop-filter`, glows, neon, decorative shadows on UI boxes (`shadow-print` is for printed objects only).
- Gradients, except the legibility scrim on full-bleed covers in `MagazineCover`.
- Hover lifts or tilts on boxes and panels (cards change border colour only). Motion outside the list above. Animated objects that can be clipped by an `overflow-hidden` parent.
- Saturated blues. Big `pink` fills behind body text. Colours outside the two source palettes.
- Tracked-out ALL-CAPS labels, eyebrow labels above headings.
- New brand hues. Status colours (`good`, `warn`, `bad`) mean status only.
- A dark mode or theme switch.
- Icon packages (Lucide, Tabler, react-icons and the like), inline `<svg>` icons in pages, brand logos, and emoji or symbols standing in for icons (→ ↗ ★ ✦ ✕). A missing icon is added to `icons.tsx` in the shared style.

## 3. Workflow

Stop at the first step that works.

1. Search the design system, then shared components, then feature folders, and the CSS too:
   ```sh
   grep -rn "<Thing>\|thing" src/components src/features src/app/globals.css
   ```
2. Reuse it as it is. Don't restyle it from outside.
3. Add a variant. It needs a real call site now, a name based on meaning (`tone="warn"`, not `"yellow"`), and must be built from tokens. Example: `ButtonSize "icon"` in `src/components/ds/button-styles.ts`.
4. Extend props. Optional only, and leaving them out must give exactly today's output. Prefer a slot (`action` on `Section` and `Notice`) over a mode.
5. New component only if it does a distinct job, at least one other page will use it (name that page), and its API fits in two sentences. It gets a header comment: what it is / why no existing component works / used by.

Every time you add a component or variant, or skip a close match, say so in the commit or reply: the need, what you searched, the outcome, and why the earlier steps didn't work.

Keep one-off UI local:
- Composition stays in the page file (`src/app/**/page.tsx`).
- A sibling file when a page gets hard to read.
- A feature folder (`src/features/<feature>/`) when several files share it.
- `src/components/ds/` only for presentation used across features. `src/components/art/` for product drawings.
- A page adding more than ~20 lines of utility soup for one element probably needs a component.

## 4. Inventory

Design system: `src/components/ds/`, imported from the barrel `@/components/ds`.

| Need | Use | Key props | Never |
|---|---|---|---|
| Action | `Button` | `type` (required), `tone` primary/secondary/quiet, `size` md/lg/icon, `busy` | raw `<button>` |
| Navigation styled as a button | `ButtonLink` | `href`, `tone`, `size` | `<Link>` with copied button classes |
| Single choice from a few options | `ChoiceGroup` | `label`, `name`, `options`, `value`, `onChange` | raw radios, `<select>` |
| Text input or textarea | `Field` | `label`, `name`, `hint`, `error`, `multiline` | raw `<input>`, `<textarea>` |
| Inline status | `Notice` | `tone` info/good/warn/bad, `action` | coloured text alone |
| Money | `Price` | `amount`, `compareAt`, `size`, `prefix`, `tone` plain/ribbon (`ribbon` = light text for the gift ribbon on `ProductTile`; the ribbon supplies the colour) | `inr()` in markup for headline prices |
| Page section with heading | `Section` | `title`, `intro`, `action`, `id` | hand-built `<section><h2>` blocks |
| Placeholder photo | `Photo` | `seed`, `width`, `height`, `alt` | raw `<img>` to picsum |
| Fade in on scroll | `Reveal` | `as`, `delay`, `className` | hand-rolled IntersectionObserver |
| Endless scrolling band | `Marquee` | `label`, `reverse`, `className` | CSS animation copied into a page |
| Icon | `*Icon` from `src/components/ds/icons.tsx` (`ArrowRightIcon`, `BagIcon`, `BookIcon`, `GiftIcon`, `TruckIcon` …) | `size`, `className` for colour | icon packages, inline SVG, emoji or symbols |

Shared art: `src/components/art/`, barrel `@/components/art`.

| Need | Use | Key props | Never |
|---|---|---|---|
| Magazine cover for a template | `MagazineCover` | `template` | per-page cover markup |
| Drawn product | `ProductArt` | `kind`, `selection`, `template`, `seed` | product images faked per page |
| Paper sizes at true scale | `SizeStack` | `sizes`, `active`, children | hand-scaled widths |
| Drawn scene for a How it works step | `StepArt` | `kind` choose/pay/upload/design/approve/deliver, `templates` | icons standing in for illustrations |

Shared feature pieces: `ProductTile` (`src/features/product/ProductTile.tsx`: dotted-border card with the drawn product, the from-price on a stitched raspberry ribbon cut by the card's top-left corner, then name and tagline; `align="center"` for a full-row tile; the grid cell takes `productCell` so names and taglines line up across a row via subgrid; used by the home shelf and `/gifts`) `ComboCard` with `tint` (`src/features/combos/ComboCard.tsx`), and `AddOnCard` (`src/features/gifts/AddOnCard.tsx`: dotted card: a small drawing of the add-on on `petal`, then name and description, then the price; from `lg` the price takes its own column on the right behind a dotted rule so the wide card stays balanced, below that it sits under the text; used by `/gifts`). The home hero's fact pills take a `HeroFact` with an icon key (`preview`, `delivery`, `templates`) because icon components can't pass from a server page into the client `SizeHero`.

Layout (used only by `src/app/layout.tsx`): `SiteHeader`, `CartLink`, `SiteFooter`, `Toaster` in `src/components/layout/`. The header is solid `paper` with the logo left, `MainNav` centred (desktop, text links with a pink rule under hover and the current page) and the berry `CartLink` pill right. Below `md`, `MainNav` hides and `MobileMenu` shows a three-line button; its panel is portalled to `<body>`, sized from the header's bottom edge so it scrolls, and closes on a link, Escape, the backdrop or a route change. Both read one list, `nav-items.ts`. Show a toast with `useToast().show()` from `src/store/toast.ts`; adds to cart go through `useAddToCart` in `src/features/cart/use-add-to-cart.ts`.

UI library: none is installed. From Next.js: `next/link` is fine in pages for inline text links; `next/font` stays in `src/app/layout.tsx`. `next/image` is not used yet. Adding a UI library needs a stated reason first.

## 5. Tokens

File: `src/app/globals.css` (`@theme` block). A raw hex, px radius or font stack anywhere else is a bug.

- Colour: `paper`, `sheet`, `ink`, `ink-soft`, `line`, `jet`, `berry`, `berry-deep`, `pink`, `candy`.
- Surface colour: `blush`, `petal`, `thistle`, `icy`, `sky`. Text on them is `ink`, `ink-soft` or `berry`; never `pink` text on a pastel. Keep each block inside one colour family: no `ink` text with a `pink` riso on a cool pastel (`thistle`, `icy`, `sky`), and no `ink` on a `pink` fill.
- Status colour: `good`, `warn`, `bad`.
- Material colour (product art only): `frame-black`, `frame-white`, `frame-wood`, `mug-rim`.
- Type: `font-display` (Bodoni Moda), `font-sans` (Familjen Grotesk). Scale `text-2xs` 11px, `xs` 13, `sm` 15, `base` 17, `lg` 21, `xl` 28, `2xl` 36, `3xl` 48, `4xl` 68, `5xl` 76, each with its line height.
- Space: Tailwind's default spacing scale, plus `control`.
- Layout: `max-w-page` (76rem). Page gutters `px-5 sm:px-8`.
- Radius: `rounded-print` 3px, `rounded-field` 0.75rem, `rounded-panel` 1.25rem, `rounded-slab` 2rem, `rounded-control` pill.
- Control height: `min-h-control` / `h-control` / `w-control` (2.75rem, 44px).
- Shadow: `shadow-print`, printed objects only. `shadow-riso` (pink offset), primary button hover only.
- Motion: `ease-paper`. Durations are Tailwind's (`duration-150`, `duration-500`). Animations: `animate-rise`, `pop-in`, `toast-in`, `bump`, `register`, `marquee`, `marquee-reverse`, `menu-in`.

Allowed raw-value exceptions:
- `src/data/mock/templates.ts`: template palettes are content, not theme.
- `src/components/art/*.tsx`: percentage, `cqw` and rotation values that draw the objects, `rounded-[x%]` shapes, the masthead `leading-[0.85] tracking-[-0.02em]`, and `style=` for template colours and computed sizes.
- `src/components/art/MagazineCover.tsx`: `from-black/35` legibility scrim.
- `style=` for computed widths: `SizeStack`, the progress bar in `src/features/order/PhotoSlots.tsx`.

## 6. Stylesheets

- One stylesheet: `src/app/globals.css`. Order: `@import "tailwindcss"` → `@theme` tokens → `@theme inline` fonts → `@utility riso` and `grain` → `@layer components` (`[data-reveal]` for `Reveal`; `details.disclosure` animates a `<details>` open and closed through `::details-content` and `interpolate-size`, used by `FaqList`; browsers without support open instantly) → `@layer base` (html/body, `:focus-visible`, `::selection`, reduced motion).
- No route-specific CSS. Routes use utilities and components.
- No class-name prefixes (`ds-*`, `is-*`) exist. Components are the naming unit. State styling uses variants: `aria-pressed:`, `peer-checked:`, `peer-focus-visible:`, `disabled:`, `group-open:`.
- New custom utilities go in `globals.css` via `@utility`, with a reason.
- Banned: new `.css` files, CSS Modules, CSS-in-JS, `!important` outside the reduced-motion rule, `style=` except the exceptions in section 5.

## 7. Pages

Standard page (server component):

```tsx
import type { Metadata } from "next";
import { getCombos } from "@/lib/catalog";
import { Section } from "@/components/ds";
import { ComboCard } from "@/features/combos/ComboCard";

export const metadata: Metadata = { title: "Gift combos" };

export default async function CombosPage() {
  const combos = await getCombos();
  return (
    <div className="mx-auto max-w-page px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-display text-3xl sm:text-4xl">Gift combos</h1>
      <Section title="For birthdays">
        <ul className="grid gap-6 md:grid-cols-3">
          {combos.map((c) => (
            <li key={c.id}><ComboCard combo={c} /></li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
```

Dynamic routes: `generateStaticParams` plus `params` read inside `<Suspense>` with a skeleton shaped like the result. Copy `src/app/products/[slug]/page.tsx`.

Five states or it isn't done:
- Loading: a skeleton shaped like the result (`ProductSkeleton`, the cart skeleton). Client views that read local storage gate on `useHydrated()`.
- Empty: says what to do and offers the action (cart and order empty states).
- Error: show what failed and a Retry. Not built yet, see section 12.
- Partial: keep stale data on screen while refetching.
- Interactive: filters, sort and page live in the URL; a filter change resets to page 1. No filters exist yet.

Cards for browsing a few rich items (`ComboCard`). Tables for scanning and comparing (none yet).

Data:
- Server components read through `@/lib/catalog` getters (`"use cache"`). Pages and features never import `@/data/mock`.
- Client state lives in Zustand stores in `src/store/` (`useCart`, `useOrders`). Writes go through `src/services/`.
- No client fetching library is installed.
- Design-system and art components are presentation only: no fetching, and no imports from `src/features`, `src/store` or `src/services`.

## 8. Accessibility and responsive

- Text inputs go through `Field`, single choices through `ChoiceGroup`.
- Icon-only controls get `aria-label` (`Button size="icon"` requires one).
- Toggles use `aria-pressed` (`SizeHero` sizes, `TemplatePicker`, cart add-ons).
- Loading controls use `aria-busy` (`Button busy`, skeletons).
- Every `<button>` sets `type`. `Button` makes it required.
- A visible `:focus-visible` ring comes from `globals.css`. Don't remove outlines.
- Status is never colour alone. `Notice` adds a text label.
- Touch targets are at least 44px (`min-h-control`). The `icon` size keeps a 44px hit area.
- `prefers-reduced-motion` is respected globally in `globals.css`.
- Check 375px, 768px and desktop. Nothing scrolls sideways except the mobile nav (it fades at the edge) and `Marquee` bands, which clip their own overflow.
- Mobile product and combo pages use a sticky bottom add bar below `lg`; keep page bottom padding clear of it.
- Breakpoints are Tailwind defaults: `sm` 640, `md` 768 (header nav switch), `lg` 1024. Don't add custom ones.

## 9. Copy

- Sentence case. No exclamation marks.
- Say the concrete thing ("You upload 12 photos after paying").
- Buttons name what happens, and the same word carries to the confirmation ("Send photos to designer" → "Photos sent to the designer").
- Legal and policy text lives on `/help`.
- Numbers come from data (catalogue getters, `src/config/site.ts`), never typed into copy.
- Placeholder prices, reviews (named "Sample customer") and photos, and the placeholder contact details in `src/config/site.ts`, must be replaced with real ones before launch. No on-site banner flags them.
- Photos reach us two ways on `/order`: upload per product, or one shared Google Drive / Google Photos folder link (checked by `checkAlbumLink` in `src/services/uploads.ts`). Keep both.

## 10. TypeScript and naming

- `strict` is on. Type every prop. No `any`.
- Literal unions over `string` (`ButtonTone`, `NoticeTone`, `ProductKind`).
- Discriminated unions for exclusive modes (`Pricing`, `FieldProps` with `multiline`).
- Components that forward to a DOM element extend its attributes (`Button`, `ButtonLink`, `Field`).
- `className` is for layout only. A look change is a variant.
- Callbacks are `onX`. Controlled inputs use `value` + `onChange` (`ChoiceGroup`, `TemplatePicker`).
- Banned in names: New, V2, Custom, Base, Generic, Wrapper, Fancy, Glass. (Product names like "Custom mug" are content, not code names.)
- Migrations: change the component and every call site in one commit. No aliases, no drive-by refactors.

## 11. Tests

There is no test runner yet. Build this first: Vitest with Testing Library and jsdom, plus a `test` script. Start with `src/lib/pricing.ts` (pure functions), then `src/components/ds/`. A new variant should test its classes and that the default output is unchanged.

Pre-finish chain today:

```sh
npm run lint && npm run typecheck && npm run build
```

Spot checks:

```sh
# raw interactive elements outside the design system
grep -rnE "<(button|input|select|textarea)\b" src --include=*.tsx | grep -v "src/components/ds/"

# raw hex, px/rem radii and font sizes outside the token file
grep -rnE "#[0-9a-fA-F]{3,8}\b|rounded-\[[0-9.]+(px|rem)\]|text-\[[0-9.]+(px|rem)\]" src --include=*.ts --include=*.tsx --include=*.css | grep -v "src/app/globals.css"
```

## 12. Known gaps

Don't copy these. Fix them when you're already changing that code.

- Raw `<button>` in `src/features/cart/CartView.tsx` (quantity stepper), `src/features/home/SizeHero.tsx` (size toggles, which copy `ChoiceGroup` chip styles) and `src/features/product/TemplatePicker.tsx`.
- Raw file `<input>` and a `<label>` styled like a secondary button in `src/features/order/PhotoSlots.tsx`. It should use `buttonClass()` or a design-system file picker.
- Skeleton blocks are hand-written in four places (`products/[slug]/page.tsx`, `CartView`, `CheckoutForm`, `UploadView`). There is no `Skeleton` component.
- The page wrapper and `<h1>` classes are repeated in every route. There is no page header component.
- The order summary `<dl>` is duplicated in `CartView` and `CheckoutForm`.
- No `error.tsx` anywhere, so there is no error state with Retry.
- Hardcoded numbers in copy: "within 3 days" in `src/features/order/UploadView.tsx`, policy windows on `src/app/help/page.tsx`.
- `/order` reads the latest order from local storage. It should become `/orders/[id]` once a backend exists.
- The default branch is `master`, while the working rules say main.
