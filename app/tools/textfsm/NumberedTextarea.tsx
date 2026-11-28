"use client";

import { useRef, type ComponentProps, type CSSProperties } from "react";
import { Textarea } from "@/components/ui/textarea";

export function NumberedTextarea({ value, ...props }: Omit<ComponentProps<"textarea">, "value" | "wrap" | "onScroll" | "className"> & { value: string }) {
  const gutter = useRef<HTMLPreElement>(null);
  const count = value.split(/\r\n?|\n/).length;
  const width = Math.max(3, String(count).length + 2);

  return (
    <div className="relative font-mono" style={{ "--gutter-width": `${width}ch` } as CSSProperties}>
      <Textarea
        {...props}
        value={value}
        wrap="off"
        className="block min-h-40 pl-[calc(var(--gutter-width)_+_0.625rem)] font-mono leading-6 md:min-h-52 md:leading-5"
        onScroll={(event) => {
          if (gutter.current) gutter.current.style.transform = `translateY(-${event.currentTarget.scrollTop}px)`;
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-px bottom-px left-px w-[var(--gutter-width)] overflow-hidden rounded-l-lg border-r bg-muted text-right text-base leading-6 text-muted-foreground select-none md:text-sm md:leading-5"
      >
        <pre ref={gutter} className="m-0 py-1 pr-[1ch]">{Array.from({ length: count }, (_, index) => index + 1).join("\n")}</pre>
      </div>
    </div>
  );
}
