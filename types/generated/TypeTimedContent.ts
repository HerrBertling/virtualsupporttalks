import type { ChainModifiers, Entry, EntryFieldTypes, EntrySkeletonType, LocaleCode } from "contentful";
import type { TypeInfoBoxSkeleton } from "./TypeInfoBox";

export interface TypeTimedContentFields {
    internalTitle: EntryFieldTypes.Symbol;
    startAt?: EntryFieldTypes.Date;
    endAt?: EntryFieldTypes.Date;
    content: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<TypeInfoBoxSkeleton>>;
}

export type TypeTimedContentSkeleton = EntrySkeletonType<TypeTimedContentFields, "timedContent">;
export type TypeTimedContent<Modifiers extends ChainModifiers, Locales extends LocaleCode = LocaleCode> = Entry<TypeTimedContentSkeleton, Modifiers, Locales>;
