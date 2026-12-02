import { Fragment, type ElementType, type ReactNode } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Words wrapped in *asterisks* render in the serif italic voice. */
  id?: string;
};

/**
 * Word-by-word reveal. Words wrapped in *asterisks* become <em>.
 * Screen readers get the plain sentence via aria-label.
 */
export function Split({ text, as: Tag = "span", className = "", id }: Props) {
  const plain = text.replace(/\*/g, "");
  const words = text.split(" ");
  let italic = false;
  return (
    <Tag id={id} className={`split ${className}`} data-reveal="">
      <span className="sr-only">{plain}</span>
      {words.map((raw, i) => {
        const starts = raw.startsWith("*");
        const ends = raw.replace(/[.,!?;:]+$/, "").endsWith("*");
        if (starts) italic = true;
        const word = raw.replace(/\*/g, "");
        let node: ReactNode = word;
        if (italic) node = <em>{word}</em>;
        if (ends) italic = false;
        return (
          <Fragment key={i}>
            <span className="w" aria-hidden="true">
              <span style={{ ["--i" as string]: i }}>{node}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
