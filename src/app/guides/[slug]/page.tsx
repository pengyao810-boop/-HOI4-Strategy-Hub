
import { guides } from "@/data/guides";
import GuideToc from "./guide-toc";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

const markdownComponents = {
  h1: ({ children }: any) => (
    <h1 className="mb-5 mt-9 text-2xl font-bold leading-snug text-white md:text-3xl">
      {children}
    </h1>
  ),

  h2: ({ children }: any) => (
    <h2 className="mb-4 mt-9 border-b border-white/10 pb-3 text-xl font-bold text-[#54D6C5] md:text-2xl">
      {children}
    </h2>
  ),

  h3: ({ children }: any) => (
    <h3 className="mb-3 mt-7 flex items-center gap-2 text-lg font-bold text-white">
      <span className="h-5 w-1 shrink-0 rounded-full bg-[#54D6C5]" />
      {children}
    </h3>
  ),

  p: ({ children }: any) => (
    <p className="mb-5 text-[15px] leading-8 text-[#B7C6D2]">
      {children}
    </p>
  ),

  strong: ({ children }: any) => (
    <strong className="font-bold text-white">
      {children}
    </strong>
  ),

  ul: ({ children }: any) => (
    <ul className="mb-7 ml-6 list-disc space-y-3 text-[15px] leading-8 text-[#B7C6D2] marker:text-[#54D6C5]">
      {children}
    </ul>
  ),

  ol: ({ children }: any) => (
    <ol className="mb-7 ml-6 list-decimal space-y-3 text-[15px] leading-8 text-[#B7C6D2] marker:font-bold marker:text-[#54D6C5]">
      {children}
    </ol>
  ),

  li: ({ children }: any) => (
    <li className="pl-2">{children}</li>
  ),

  table: ({ children }: any) => (
    <div className="mb-8 mt-6 overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),

  thead: ({ children }: any) => (
    <thead className="bg-[#203747] text-[#54D6C5]">
      {children}
    </thead>
  ),

  tbody: ({ children }: any) => (
    <tbody className="divide-y divide-white/10">
      {children}
    </tbody>
  ),

  th: ({ children }: any) => (
    <th className="whitespace-nowrap px-4 py-4 font-semibold">
      {children}
    </th>
  ),

  td: ({ children }: any) => (
    <td className="px-4 py-4 leading-7 text-[#B7C6D2] even:bg-white/[0.02]">
      {children}
    </td>
  ),

  blockquote: ({ children }: any) => (
    <blockquote className="my-7 rounded-r-xl border-l-4 border-[#54D6C5] bg-[#0B1A25] px-5 py-5 text-[#C2D0DA] [&>p:last-child]:mb-0">
      {children}
    </blockquote>
  ),

  hr: () => (
    <hr className="my-9 border-white/10" />
  ),

  a: ({ children, href }: any) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#54D6C5] underline underline-offset-4 hover:text-white"
    >
      {children}
    </a>
  ),

  code: ({ children }: any) => (
    <code className="rounded bg-black/30 px-2 py-1 text-sm text-[#54D6C5]">
      {children}
    </code>
  ),
};

export default async function GuideDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);

  if (!guide) {
    return (
      <main className="min-h-screen bg-[#0B121A] px-6 py-24 text-center text-white">
        <h1 className="text-3xl font-bold">
          暂时找不到这篇攻略
        </h1>

        <p className="mt-4 text-[#A9BAC8]">
          请检查访问地址，或者返回攻略首页。
        </p>

        <a
          href="/"
          className="mt-8 inline-block rounded-lg bg-[#54D6C5] px-6 py-3 font-semibold text-[#0B121A]"
        >
          返回首页
        </a>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B121A] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <a
          href="/"
          className="text-sm text-[#54D6C5] transition hover:text-white"
        >
          ← 返回攻略首页
        </a>

        {/* 攻略标题区域 */}
        <div className="mt-10 border-b border-white/10 pb-9">
          <span className="inline-flex rounded-full border border-[#54D6C5]/30 bg-[#54D6C5]/5 px-3 py-1 text-sm text-[#54D6C5]">
            {guide.category}
          </span>

          <h1 className="mt-6 max-w-5xl text-3xl font-bold leading-tight text-white md:text-5xl">
            {guide.title}
          </h1>

          <p className="mt-5 max-w-4xl text-[15px] leading-8 text-[#A9BAC8]">
            {guide.description}
          </p>
        </div>

        {/* 攻略基础信息 */}
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["适用版本", guide.version],
            ["所需 DLC", guide.dlc],
            ["资料来源", guide.source],
            ["验证状态", guide.status],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-[#142331] p-4 transition hover:border-[#54D6C5]/30"
            >
              <p className="text-xs text-[#8295A5]">
                {label}
              </p>

              <p className="mt-2 text-sm font-semibold text-white">
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 text-xs text-[#8295A5]">
          最近更新：{guide.updated}
        </div>

        {/* 正文与目录 */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-4">

          {guide.sections.length > 0 && (
            <aside className="lg:col-span-1 lg:sticky lg:top-8 lg:self-start">
              <GuideToc
                headings={guide.sections.map(
                  (section) => section.heading
                )}
              />
            </aside>
          )}

          <article className="min-w-0 space-y-8 lg:col-span-3">

            {guide.sections.length > 0 ? (
              guide.sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={`section-${index}`}
                  className="scroll-mt-8 rounded-2xl border border-white/10 bg-[#142331] p-6 transition-colors hover:border-white/20 md:p-9"
                >

                  {/* 章节标题 */}
                  <div className="mb-7 flex items-center gap-4 border-b border-white/10 pb-6">

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#54D6C5]/10 text-sm font-bold text-[#54D6C5]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <p className="mb-1 text-xs tracking-widest text-[#8295A5]">
                        CHAPTER {String(index + 1).padStart(2, "0")}
                      </p>

                      <h2 className="text-xl font-bold leading-snug text-white md:text-2xl">
                        {section.heading}
                      </h2>
                    </div>
                  </div>

                  {/* Markdown 正文 */}
                  <div className="markdown-content">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={markdownComponents}
                    >
                      {section.content}
                    </ReactMarkdown>
                  </div>

                </section>
              ))
            ) : (
              <section className="rounded-2xl border border-white/10 bg-[#142331] p-8">
                <h2 className="text-xl font-bold">
                  攻略内容正在整理中
                </h2>

                <p className="mt-4 leading-8 text-[#A9BAC8]">
                  这篇攻略已经建立资料入口，正文尚未完成。
                  后续将补充具体内容、适用版本及验证依据。
                </p>
              </section>
            )}

          </article>
        </div>

        {/* 攻略说明 */}
        <div className="mt-12 rounded-xl border border-[#54D6C5]/20 bg-[#54D6C5]/5 p-6">
          <p className="font-semibold text-[#54D6C5]">
            攻略说明
          </p>

          <p className="mt-3 text-sm leading-7 text-[#A9BAC8]">
            本页面内容可能仍在整理或验证中。
            请以页面标注的适用版本、资料来源和验证状态为准。
            不同版本、DLC及游戏环境可能影响具体策略效果。
          </p>
        </div>

        {/* 页脚 */}
        <footer className="mt-14 border-t border-white/10 py-8 text-center text-sm text-[#8295A5]">
          HOI4 Strategy Hub · 钢铁雄心4玩家攻略资料库
        </footer>

      </div>
    </main>
  );
}
