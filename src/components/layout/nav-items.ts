import { BookIcon, BoxIcon, GiftIcon, HelpIcon, PhotosIcon, TemplateIcon } from "@/components/ds/icons";

/** Main navigation, shared by the desktop bar and the phone menu. Icons show in the phone menu only. */
export const shopNav = [
  { href: "/products/magazine", label: "Magazines", Icon: BookIcon },
  { href: "/products/polaroids", label: "Polaroids", Icon: PhotosIcon },
  { href: "/gifts", label: "Gifts", Icon: GiftIcon },
  { href: "/combos", label: "Combos", Icon: BoxIcon },
  { href: "/templates", label: "Templates", Icon: TemplateIcon },
] as const;

export const helpNav = { href: "/help", label: "Help", Icon: HelpIcon } as const;

export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
