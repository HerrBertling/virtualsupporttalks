import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";

export interface TypeInfoBoxFields {
    internalTitle: EntryFieldTypes.Symbol;
    variant: EntryFieldTypes.Symbol<"info" | "warning">;
    title?: EntryFieldTypes.Symbol;
    content: EntryFieldTypes.RichText;
    buttonText?: EntryFieldTypes.Symbol;
    buttonUrl?: EntryFieldTypes.Symbol;
}

export type TypeInfoBoxSkeleton = EntrySkeletonType<TypeInfoBoxFields, "infoBox">;
export type TypeInfoBox<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeInfoBoxSkeleton, Modifiers, Locales>;
