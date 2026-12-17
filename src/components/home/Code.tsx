import React from "react";
import { Highlight } from "prism-react-renderer";
import { useColorMode } from "@docusaurus/theme-common";
import { burgerDark, burgerLight } from "../../prism/burgerThemes";

type CodeProps = {
  code: string;
  language?: string;
  /** Identifiers to emphasize (for example the field under the pointer). */
  highlight?: string | null;
  className?: string;
  /** Called with an identifier when the pointer enters a token in `linkable`. */
  onHoverToken?: (token: string | null) => void;
  linkable?: string[];
  lineNumbers?: boolean;
};

/** Syntax-highlighted code for the dark product windows on the homepage. */
export function Code({
  code,
  language = "tsx",
  highlight = null,
  className,
  onHoverToken,
  linkable = [],
  lineNumbers = false,
}: CodeProps) {
  const { colorMode } = useColorMode();
  return (
    <Highlight code={code} language={language} theme={colorMode === "dark" ? burgerDark : burgerLight}>
      {({ tokens, getLineProps, getTokenProps }) => (
        <pre className={`ba-code ${className ?? ""}`}>
          <code>
            {tokens.map((line, i) => {
              const { key: _lineKey, ...lineProps } = getLineProps({ line });
              return (
                <div key={i} {...lineProps} style={undefined} className="whitespace-pre">
                  {lineNumbers && (
                    <span className="inline-block w-7 select-none pr-3 text-right text-[color:var(--ba-win-lineno)]">
                      {i + 1}
                    </span>
                  )}
                  {line.map((token, k) => {
                    const { key: _tokenKey, ...props } = getTokenProps({ token });
                    const text = token.content.trim();
                    const isLinkable = linkable.includes(text);
                    const active = highlight !== null && text === highlight;
                    if (isLinkable) {
                      // Underline the word only, not the spaces around it.
                      const lead = token.content.match(/^\s*/)?.[0] ?? "";
                      const trail = token.content.match(/\s*$/)?.[0] ?? "";
                      return (
                        <span key={k} {...props}>
                          {lead}
                          <span
                            onMouseEnter={() => onHoverToken?.(text)}
                            onMouseLeave={() => onHoverToken?.(null)}
                            className={
                              active
                                ? "cursor-pointer rounded-[4px] bg-[rgba(255,166,43,0.22)] outline outline-1 outline-[rgba(255,166,43,0.55)] transition-colors"
                                : "cursor-pointer rounded-[4px] underline decoration-[rgba(255,178,63,0.55)] decoration-dotted underline-offset-[3px] transition-colors hover:bg-[color:var(--ba-win-tint-strong)]"
                            }
                          >
                            {text}
                          </span>
                          {trail}
                        </span>
                      );
                    }
                    return (
                      <span
                        key={k}
                        {...props}
                        onMouseEnter={isLinkable ? () => onHoverToken?.(text) : undefined}
                        onMouseLeave={isLinkable ? () => onHoverToken?.(null) : undefined}
                        className={
                          active
                            ? "rounded-[4px] bg-[rgba(255,166,43,0.22)] outline outline-1 outline-[rgba(255,166,43,0.55)] transition-colors"
                            : isLinkable
                              ? "cursor-pointer rounded-[4px] underline decoration-[rgba(255,178,63,0.55)] decoration-dotted underline-offset-[3px] transition-colors hover:bg-[color:var(--ba-win-tint-strong)]"
                              : undefined
                        }
                      />
                    );
                  })}
                </div>
              );
            })}
          </code>
        </pre>
      )}
    </Highlight>
  );
}
