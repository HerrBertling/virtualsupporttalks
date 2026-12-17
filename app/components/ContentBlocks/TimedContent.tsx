import type { ReactNode } from "react";
import { isWithinWindow } from "~/utils/timeWindow";
import type { TimedContentFields } from "./pendingTypes";

type TimedContentProps = TimedContentFields & {
  children: ReactNode;
};

/**
 * Shows its children only while the current time is inside the window.
 * Adds no markup of its own, so it never changes the spacing of the page.
 */
export default function TimedContent({ startAt, endAt, children }: TimedContentProps) {
  if (!isWithinWindow(startAt, endAt)) return null;
  return <>{children}</>;
}
