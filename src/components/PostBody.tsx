import type { Block } from "@/lib/posts";

// Minimal inline bold parser: **text** -> <strong>
function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-brand-navy-dark">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function PostBody({ body }: { body: Block[] }) {
  return (
    <div className="space-y-5">
      {body.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="mt-10 text-2xl font-bold text-brand-navy-dark">
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} className="text-lg leading-relaxed text-slate-700">
                {renderInline(block.text)}
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-slate-700">
                    <span aria-hidden="true" className="mt-1 text-brand-red">✓</span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-slate-700">
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-semibold text-white"
                    >
                      {j + 1}
                    </span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <div
                key={i}
                className="rounded-xl border border-surface-border bg-surface-muted p-5 text-sm text-slate-600"
              >
                {renderInline(block.text)}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
