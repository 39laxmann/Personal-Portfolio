import type { ReactNode } from "react";
import { CodeBlock } from "./code-block";

function inline(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    const image = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/); if (image) return <img key={index} src={image[2]} alt={image[1]} />;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/); if (link) return <a key={index} href={link[2]} rel={link[2].startsWith("http") ? "noreferrer" : undefined}>{link[1]}</a>;
    return part;
  });
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.replace(/\r/g, "").split("\n");
  const nodes: ReactNode[] = []; let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index += 1; continue; }
    if (line.startsWith("```")) { const language = line.slice(3).trim(); const code: string[] = []; index += 1; while (index < lines.length && !lines[index].startsWith("```")) { code.push(lines[index]); index += 1; } nodes.push(<CodeBlock code={code.join("\n")} language={language} key={`code-${index}`} />); index += 1; continue; }
    const heading = line.match(/^(#{2,4})\s+(.+)$/); if (heading) { const level = heading[1].length; const text = heading[2]; nodes.push(level === 2 ? <h2 key={index}>{inline(text)}</h2> : level === 3 ? <h3 key={index}>{inline(text)}</h3> : <h4 key={index}>{inline(text)}</h4>); index += 1; continue; }
    if (line.startsWith("> ")) { nodes.push(<blockquote key={index}>{inline(line.slice(2))}</blockquote>); index += 1; continue; }
    if (/^[-*]\s+/.test(line)) { const items: string[] = []; while (index < lines.length && /^[-*]\s+/.test(lines[index])) { items.push(lines[index].replace(/^[-*]\s+/, "")); index += 1; } nodes.push(<ul key={`ul-${index}`}>{items.map((item) => <li key={item}>{inline(item)}</li>)}</ul>); continue; }
    if (/^\d+\.\s+/.test(line)) { const items: string[] = []; while (index < lines.length && /^\d+\.\s+/.test(lines[index])) { items.push(lines[index].replace(/^\d+\.\s+/, "")); index += 1; } nodes.push(<ol key={`ol-${index}`}>{items.map((item) => <li key={item}>{inline(item)}</li>)}</ol>); continue; }
    const paragraph = [line]; index += 1; while (index < lines.length && lines[index].trim() && !/^(#{2,4})\s|^```|^> |^[-*]\s+|^\d+\.\s+/.test(lines[index])) { paragraph.push(lines[index]); index += 1; } nodes.push(<p key={`p-${index}`}>{inline(paragraph.join(" "))}</p>);
  }
  return <div className="prose-content">{nodes}</div>;
}
