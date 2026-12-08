import { Fragment } from "react";
import type { RichPart } from "@/lib/data";
import { SourceChip } from "./SourceChip";

/** Renders an array of [text, claimId?] runs, appending source chips. */
export function Rich({ parts }: { parts: RichPart[] }) {
  return (
    <>
      {parts.map(([txt, src], i) => (
        <Fragment key={i}>
          {txt}
          {src ? <SourceChip id={src} /> : null}
        </Fragment>
      ))}
    </>
  );
}
