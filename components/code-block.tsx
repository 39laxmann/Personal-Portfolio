"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

const keywordPattern = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\/\/.*$|\b(?:const|let|var|function|return|import|from|export|default|type|interface|class|new|async|await|if|else|for|while|true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b)/gm;

export function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }
  const tokens = code.split(keywordPattern);
  return <div className="code-block"><div className="code-toolbar"><span>{language || "text"}</span><button type="button" onClick={copy} aria-label="Copy code">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy"}</button></div><pre><code>{tokens.map((token, index) => { let className = ""; if (/^("|'|`)/.test(token)) className = "tok-string"; else if (/^\/\//.test(token)) className = "tok-comment"; else if (/^\d/.test(token)) className = "tok-number"; else if (keywordPattern.test(token)) className = "tok-keyword"; keywordPattern.lastIndex = 0; return <span className={className} key={`${index}-${token.slice(0, 6)}`}>{token}</span>; })}</code></pre></div>;
}
