import type { Entry } from "contentful";
import type { ReactNode } from "react";
import type { TypeInfoBoxSkeleton } from "../../../types/contentful";
import CleverLink from "../CleverLink";
import ContentfulRichText from "../ContentfulRichText";

type InfoBoxProps = Omit<
  Entry<TypeInfoBoxSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">["fields"],
  "internalTitle" | "variant"
> & { variant?: Entry<TypeInfoBoxSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">["fields"]["variant"] };

type Variant = NonNullable<InfoBoxProps["variant"]>;

// Ink on green is 9.1:1 and ink on amber-400 is well above AA, so the text stays
// dark in both variants. Only the surface and the icon disc change.
const styles: Record<Variant, { surface: string; disc: string; button: string }> = {
  info: {
    surface: "bg-vsp-25",
    disc: "bg-vsp-500",
    button: "bg-vsp-500 border-vsp-500 hover:bg-vsp-600 hover:border-vsp-600",
  },
  warning: {
    surface: "bg-amber-50",
    disc: "bg-amber-400",
    button: "bg-amber-400 border-amber-400 hover:bg-amber-500 hover:border-amber-500",
  },
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const InfoIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" />
    <path d="M12 7.5h.01" />
  </Icon>
);

const WarningIcon = () => (
  <Icon>
    <path d="M10.3 4.2 2.9 17a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
    <path d="M12 9.5v4" />
    <path d="M12 17h.01" />
  </Icon>
);

export default function InfoBox({
  variant = "info",
  title,
  content,
  buttonText,
  buttonUrl,
}: InfoBoxProps) {
  const look = styles[variant] ?? styles.info;
  const hasButton = buttonText && buttonUrl;

  return (
    <aside className="mx-auto w-full max-w-4xl px-4 py-6 md:px-12">
      <div
        role="note"
        className={`flex flex-wrap items-center gap-x-6 gap-y-4 rounded-panel px-5 py-6 text-ink sm:px-6 md:px-8 ${look.surface}`}
      >
        <div
          className={`flex h-14 w-14 flex-none items-center justify-center rounded-full ${look.disc}`}
        >
          {variant === "warning" ? <WarningIcon /> : <InfoIcon />}
        </div>

        <div className="min-w-0 flex-1 basis-72">
          {title && (
            <p className="mb-1 font-headline text-xl font-semibold leading-snug">{title}</p>
          )}
          {/* Trim the prose margins so the text sits centred beside the icon, and hide the
              empty paragraph Contentful's editor leaves at the end of a rich text field. */}
          {/* List items wrap their text in a paragraph, whose margin doubles the gap. */}
          <div className="[&_.richtext>:first-child]:mt-0 [&_.richtext>:last-child]:mb-0 [&_.richtext_p:empty]:hidden [&_.richtext_li>p]:my-0 [&_.richtext]:[--tw-prose-bullets:theme(colors.slate.500)]">
            {content && <ContentfulRichText content={content} />}
          </div>
        </div>

        {hasButton && (
          <CleverLink
            to={buttonUrl}
            unstyled
            className={`font-inherit inline-flex w-full min-w-0 max-w-full flex-none items-center justify-center rounded-full border-2 px-[28px] py-[13px] text-center tracking-button text-ink no-underline transition-colors duration-300 sm:w-auto ${look.button}`}
          >
            {buttonText}
          </CleverLink>
        )}
      </div>
    </aside>
  );
}
