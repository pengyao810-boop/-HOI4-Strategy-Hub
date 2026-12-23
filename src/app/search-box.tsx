
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { guides } from "@/data/guides";

export default function SearchBox() {
  const router = useRouter();

  const [keyword, setKeyword] = useState("");
  const [searched, setSearched] = useState(false);

  const results = useMemo(() => {
    const query = keyword.trim().toLowerCase();

    if (!query) return [];

    return guides.filter((item) => {
      const content = [
        item.title,
        item.category,
        item.description,
        ...item.keywords,
      ]
        .join(" ")
        .toLowerCase();

      return content.includes(query);
    });
  }, [keyword]);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearched(true);
  }

  function handleSelect(slug: string) {
    router.push(`/guides/${slug}`);
  }

  return (
    <div className="relative mt-8 w-full max-w-xl">
      <form
        onSubmit={handleSearch}
        className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#142331] p-2 transition focus-within:border-[#54D6C5]/60"
      >
        <span className="pl-3 text-lg text-[#54D6C5]">⌕</span>

        <input
          value={keyword}
          onChange={(event) => {
            setKeyword(event.target.value);
            setSearched(false);
          }}
          placeholder="搜索国家、攻略、游戏机制……"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-500"
        />

        <button
          type="submit"
          className="rounded-lg bg-[#54D6C5] px-5 py-2.5 text-sm font-semibold text-[#0B121A] transition hover:bg-[#75E6D7]"
        >
          搜索
        </button>
      </form>

      {keyword.trim() !== "" && (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#142331] shadow-2xl shadow-black/50">
          <div className="border-b border-white/10 px-4 py-3 text-xs text-slate-500">
            {searched ? "搜索结果" : "匹配的攻略"}
            <span className="ml-2 text-[#54D6C5]">
              {results.length} 条
            </span>
          </div>

          {results.length > 0 ? (
            <div className="max-h-80 overflow-y-auto">
              {results.map((item) => (
                <button
                  type="button"
                  key={item.slug}
                  onClick={() => handleSelect(item.slug)}
                  className="block w-full border-b border-white/[0.05] px-4 py-4 text-left transition last:border-0 hover:bg-[#54D6C5]/[0.06]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-200">
                      {item.title}
                    </span>
                    <span className="shrink-0 text-xs text-[#54D6C5]">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-4 py-8 text-center text-sm text-slate-500">
              暂时没有找到相关攻略，试试其他关键词。
            </div>
          )}
        </div>
      )}
    </div>
  );
}
