import type { Entry } from "contentful";
import type { TypeInfoBoxSkeleton } from "../../../types/contentful";
import CleverButton from "../CleverButton";
import ContentfulRichText from "../ContentfulRichText";

type InfoBoxProps = Entry<TypeInfoBoxSkeleton, "WITHOUT_UNRESOLVABLE_LINKS">["fields"];

const variantClasses: Record<InfoBoxProps["variant"], string> = {
  info: "border-vsp-500 bg-vsp-25",
  warning: "border-amber-500 bg-amber-50",
};

export default function InfoBox({
  variant = "info",
  title,
  content,
  buttonText,
  buttonUrl,
}: Omit<InfoBoxProps, "internalTitle" | "variant"> & { variant?: InfoBoxProps["variant"] }) {
  const hasButton = buttonText && buttonUrl;

  return (
    <aside className="mx-auto w-full max-w-4xl px-4 py-6 md:px-12">
      <div
        role="note"
        className={`rounded-card border-2 px-6 py-5 ${variantClasses[variant] ?? variantClasses.info}`}
      >
        {title && <p className="mb-2 font-headline text-xl font-bold text-ink">{title}</p>}
        {content && <ContentfulRichText content={content} />}
        {hasButton && (
          <div className="mt-4">
            <CleverButton to={buttonUrl} variant="secondary">
              {buttonText}
            </CleverButton>
          </div>
        )}
      </div>
    </aside>
  );
}
