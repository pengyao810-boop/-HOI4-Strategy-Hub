
"use client";

import { useState } from "react";

export default function GuideToc({
  headings,
}: {
  headings: string[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="rounded-2xl border border-white/10 bg-[#142331] p-5">
      <h2 className="mb-4 text-sm font-bold text-white">
        本篇攻略目录
      </h2>

      <nav className="space-y-2">
        {headings.map((heading, index) => (
          <a
            key={heading}
            href={`#section-${index}`}
            onClick={() => setActiveIndex(index)}
            className={`block rounded-lg px-3 py-2 text-sm transition ${
              activeIndex === index
                ? "bg-[#54D6C5]/10 text-[#54D6C5]"
                : "text-[#A9BAC8] hover:bg-white/5 hover:text-white"
            }`}
          >
            {heading}
          </a>
        ))}
      </nav>
    </aside>
  );
}
