
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Guide } from "@/data/guides";

export default function GuideFilter({
  guides,
}: {
  guides: Guide[];
}) {
  const [status, setStatus] = useState("全部状态");
  const [source, setSource] = useState("全部来源");

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      const matchesStatus =
        status === "全部状态" || guide.status === status;

      const matchesSource =
        source === "全部来源" || guide.source === source;

      return matchesStatus && matchesSource;
    });
  }, [guides, status, source]);

  return (
    <div>
      <div className="mb-8 rounded-xl border border-white/10 bg-[#142331] p-5">
        <div className="mb-5">
          <h2 className="text-lg font-semibold">筛选攻略</h2>
          <p className="mt-2 text-sm text-[#A9BAC8]">
            根据资料验证状态和来源，快速找到需要的内容。
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs text-[#A9BAC8]">
              验证状态
            </label>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#0B121A] px-4 py-3 text-sm text-white outline-none focus:border-[#54D6C5]"
            >
              <option>全部状态</option>
              <option>已验证</option>
              <option>待验证</option>
              <option>待补充</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs text-[#A9BAC8]">
              资料来源
            </label>
            <select
              value={source}
              onChange={(event) => setSource(event.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#0B121A] px-4 py-3 text-sm text-white outline-none focus:border-[#54D6C5]"
            >
              <option>全部来源</option>
              <option>官方资料</option>
              <option>玩家实测</option>
              <option>玩家经验分享</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-xs text-[#A9BAC8]">
            找到 {filteredGuides.length} 篇攻略
          </p>

          <button
            onClick={() => {
              setStatus("全部状态");
              setSource("全部来源");
            }}
            className="text-xs text-[#54D6C5] transition hover:text-white"
          >
            重置筛选
          </button>
        </div>
      </div>

      <div className="grid gap-5">
        {filteredGuides.length > 0 ? (
          filteredGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group rounded-xl border border-white/10 bg-[#142331] p-6 transition hover:border-[#54D6C5]/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#54D6C5]">
                  {guide.category}
                </span>

                <span className="text-xs text-[#A9BAC8]">
                  {guide.status}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold transition group-hover:text-[#54D6C5]">
                {guide.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#A9BAC8]">
                {guide.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#718596]">
                <span>版本：{guide.version}</span>
                <span>来源：{guide.source}</span>
                <span>更新：{guide.updated}</span>
              </div>
            </Link>
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-white/15 bg-[#142331]/50 px-6 py-12 text-center">
            <p className="text-lg font-medium text-white">
              没有找到符合条件的攻略
            </p>
            <p className="mt-3 text-sm text-[#A9BAC8]">
              可以尝试调整筛选条件。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
