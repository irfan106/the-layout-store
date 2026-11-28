import type { ReactNode, SVGProps } from "react";

/**
 * The Layout's icon set, drawn by hand. Every icon shares one style: 24×24 grid,
 * line only, 1.8 stroke, rounded ends, coloured by the surrounding text. The only
 * per-use setting is `size` (default 16). Icons are decorative (aria-hidden): pair
 * them with visible text or give the control an aria-label.
 */
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children" | "stroke" | "strokeWidth"> {
  size?: number;
}

export type IconComponent = (props: IconProps) => ReactNode;

function icon(displayName: string, paths: ReactNode): IconComponent {
  function Icon({ size = 16, ...rest }: IconProps) {
    return (
      <svg
        aria-hidden
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...rest}
      >
        {paths}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

/* Arrows and actions */
export const ArrowRightIcon = icon("ArrowRightIcon", <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>);
export const PlusIcon = icon("PlusIcon", <><path d="M12 5v14" /><path d="M5 12h14" /></>);
export const MinusIcon = icon("MinusIcon", <path d="M5 12h14" />);
export const CheckIcon = icon("CheckIcon", <path d="m5 12.5 4.5 4.5L19 7" />);
export const CloseIcon = icon("CloseIcon", <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>);
export const TrashIcon = icon(
  "TrashIcon",
  <><path d="M4 7h16" /><path d="M9 7V4.5h6V7" /><path d="m6 7 1 13h10l1-13" /><path d="M10 11v5" /><path d="M14 11v5" /></>,
);
export const SendIcon = icon("SendIcon", <><path d="M21 3 10.5 13.5" /><path d="M21 3l-6.5 18-4-7.5-7.5-4L21 3Z" /></>);
export const LinkIcon = icon(
  "LinkIcon",
  <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5" /></>,
);
export const UploadIcon = icon(
  "UploadIcon",
  <><path d="M12 15V4" /><path d="m8 8 4-4 4 4" /><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></>,
);
export const AddPhotoIcon = icon(
  "AddPhotoIcon",
  <><rect x="3" y="6" width="14" height="14" rx="2" /><path d="m3 16 4-4 4 4 2-2 4 4" /><path d="M20 2.5v6" /><path d="M17 5.5h6" /></>,
);

/* Shop */
export const BagIcon = icon("BagIcon", <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>);
export const BookIcon = icon(
  "BookIcon",
  <><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" /><path d="M12 6.5v13" /></>,
);
export const PhotosIcon = icon(
  "PhotosIcon",
  <><rect x="7" y="3.5" width="13.5" height="13.5" rx="1.5" /><path d="M4 7v12.5a1 1 0 0 0 1 1h12.5" /><path d="m7 14 3.5-3.5 3 3 2-2 3 3" /></>,
);
export const GiftIcon = icon(
  "GiftIcon",
  <>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M5 12v8h14v-8" />
    <path d="M12 8v12" />
    <path d="M12 8c-1.5-3-5-3.5-5-1.2C7 8 9.5 8 12 8Z" />
    <path d="M12 8c1.5-3 5-3.5 5-1.2C17 8 14.5 8 12 8Z" />
  </>,
);
export const BoxIcon = icon(
  "BoxIcon",
  <><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4 7.5 8 4.5 8-4.5" /><path d="M12 12v9" /></>,
);
export const TemplateIcon = icon(
  "TemplateIcon",
  <><rect x="3.5" y="3.5" width="17" height="17" rx="2" /><path d="M3.5 9h17" /><path d="M9.5 9v11.5" /></>,
);
export const CardIcon = icon(
  "CardIcon",
  <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18" /><path d="M7 15h4" /></>,
);
export const TruckIcon = icon(
  "TruckIcon",
  <>
    <path d="M3 6.5h11V16H3Z" />
    <path d="M14 9.5h3.5L21 13v3h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </>,
);
export const EyeIcon = icon(
  "EyeIcon",
  <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>,
);
export const SparkleIcon = icon("SparkleIcon", <path d="M12 3c.6 4.5 2.5 6.4 7 7-4.5.6-6.4 2.5-7 7-.6-4.5-2.5-6.4-7-7 4.5-.6 6.4-2.5 7-7Z" />);

/* Places and contact */
export const HomeIcon = icon("HomeIcon", <><path d="m4 11 8-7 8 7" /><path d="M6 9.5V20h12V9.5" /><path d="M10 20v-5h4v5" /></>);
export const ChatIcon = icon("ChatIcon", <path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" />);
export const MailIcon = icon("MailIcon", <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>);
export const ClockIcon = icon("ClockIcon", <><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></>);
/** A camera outline standing in for Instagram; the set has no brand marks. */
export const InstagramIcon = icon(
  "InstagramIcon",
  <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></>,
);

/* Status */
export const InfoIcon = icon("InfoIcon", <><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8v.01" /></>);
export const CheckCircleIcon = icon("CheckCircleIcon", <><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.7 2.7L16 9.5" /></>);
export const AlertIcon = icon("AlertIcon", <><path d="M12 3.5 21 19.5H3L12 3.5Z" /><path d="M12 10v4" /><path d="M12 17v.01" /></>);
export const XCircleIcon = icon("XCircleIcon", <><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6" /><path d="m15 9-6 6" /></>);
export const HelpIcon = icon(
  "HelpIcon",
  <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" /><path d="M12 17v.01" /></>,
);
export const BanIcon = icon("BanIcon", <><circle cx="12" cy="12" r="9" /><path d="m5.6 5.6 12.8 12.8" /></>);
export const ShieldIcon = icon(
  "ShieldIcon",
  <><path d="M12 3 19.5 6v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6L12 3Z" /><path d="m8.8 12 2.2 2.2 4.2-4.4" /></>,
);
