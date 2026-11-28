import { ButtonLink } from "@/components/ds";
import { HomeIcon } from "@/components/ds/icons";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-5 py-24 sm:px-8">
      <p className="riso font-display text-4xl italic text-berry">404</p>
      <h1 className="mt-4 font-display text-2xl">This page is not in print</h1>
      <p className="mt-3 max-w-md text-ink-soft">The link may be old or mistyped. Start from the shop instead.</p>
      <ButtonLink href="/" className="mt-8">
        <HomeIcon />
        Go to the shop
      </ButtonLink>
    </div>
  );
}
