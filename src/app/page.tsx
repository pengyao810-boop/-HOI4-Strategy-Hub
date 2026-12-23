import SearchBox from "./search-box";
const guides = [
  {
    number: "01",
    category: "NATIONAL STRATEGY",
    title: "德国：从1936年开始的工业与扩张路线",
    description: "国策规划、工业建设与战争准备，梳理德国前期发展的核心思路。",
    version: "版本待核实",
    tag: "国家攻略",
  },
  {
    number: "02",
    category: "MILITARY SYSTEM",
    title: "陆军师编制：宽度、营配置与支援连",
    description: "从战场地形到战斗宽度，理解不同师编制的适用场景。",
    version: "版本待核实",
    tag: "军事系统",
  },
  {
    number: "03",
    category: "GAME MECHANICS",
    title: "工业体系：生产效率与工厂建设",
    description: "理解生产线、效率增长和资源配置之间的关系。",
    version: "版本待核实",
    tag: "游戏机制",
  },
];

const tools = [
  {
    number: "A1",
    title: "师编制计算器",
    desc: "计算战斗宽度与部队配置",
    symbol: "⌘",
  },
  {
    number: "A2",
    title: "国策路线规划器",
    desc: "规划国策顺序与发展方向",
    symbol: "⌁",
  },
  {
    number: "A3",
    title: "版本资料库",
    desc: "查询更新记录与机制变化",
    symbol: "◫",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B121A] text-[#E5EDF2]">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0B121A]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#54D6C5] text-lg font-black text-[#0B121A]">
              H
            </div>
            <div>
              <div className="text-lg font-bold tracking-wide">
                STRATEGY<span className="text-[#54D6C5]"> HUB</span>
              </div>
              <div className="text-[9px] tracking-[0.28em] text-slate-500">
                HEARTS OF IRON IV
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#" className="text-[#54D6C5]">首页</a>
<a href="/categories" className="text-slate-400 transition hover:text-white">攻略资料</a>            <a href="#tools" className="text-slate-400 transition hover:text-white">实用工具</a>
            <a href="#community" className="text-slate-400 transition hover:text-white">玩家社区</a>
          </nav>

          <a href="#guides" className="rounded-lg border border-[#54D6C5]/40 px-4 py-2 text-sm text-[#54D6C5] transition hover:bg-[#54D6C5] hover:text-[#0B121A]">
            开始探索 ↗
          </a>
        </div>
      </header>

      <section className="relative">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[#54D6C5]/[0.06] blur-[110px]" />
        <div className="pointer-events-none absolute left-0 top-40 h-px w-full bg-gradient-to-r from-transparent via-[#54D6C5]/20 to-transparent" />

        <div className="relative mx-auto grid max-w-[1380px] gap-14 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-8 flex items-center gap-3 text-xs tracking-[0.18em] text-[#54D6C5]">
              <span className="h-px w-8 bg-[#54D6C5]" />
              A STRATEGY DATABASE FOR PLAYERS
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.2] tracking-tight md:text-7xl">
              理解机制
              <br />
              <span className="text-[#54D6C5]">掌握战略。</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              一个面向钢铁雄心4玩家的战略资料平台。
              从国家攻略、军事编制到游戏机制，
              让每一份经验都有据可查。
            </p><SearchBox />

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#guides" className="rounded-lg bg-[#54D6C5] px-6 py-3.5 font-semibold text-[#0B121A] transition hover:bg-[#75E6D7]">
                浏览攻略资料 →
              </a>
              <a href="#tools" className="rounded-lg border border-white/15 px-6 py-3.5 text-slate-300 transition hover:border-[#54D6C5] hover:text-[#54D6C5]">
                查看玩家工具
              </a>
            </div>

            <div className="mt-16 grid max-w-lg grid-cols-3 border-t border-white/10 pt-6">
              <div>
                <div className="text-2xl font-semibold">01</div>
                <div className="mt-2 text-xs text-slate-500">官方资料</div>
              </div>
              <div>
                <div className="text-2xl font-semibold">02</div>
                <div className="mt-2 text-xs text-slate-500">玩家实测</div>
              </div>
              <div>
                <div className="text-2xl font-semibold">03</div>
                <div className="mt-2 text-xs text-slate-500">经验分享</div>
              </div>
            </div>
          </div>

          <div className="relative flex items-center">
            <div className="w-full rounded-2xl border border-white/10 bg-[#111E2A] p-5 shadow-2xl shadow-black/30 md:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <div className="text-xs tracking-[0.2em] text-[#54D6C5]">KNOWLEDGE CENTER</div>
                  <div className="mt-2 text-lg font-semibold">战略资料总览</div>
                </div>
                <div className="rounded-lg bg-[#54D6C5]/10 px-3 py-2 text-xs text-[#54D6C5]">
                  HUB / 001
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  ["01", "国家与国策", "NATIONAL FOCUS", "国家路线、国策规划"],
                  ["02", "军事与编制", "MILITARY", "陆军、海军、空军"],
                  ["03", "工业与经济", "INDUSTRY", "工厂、资源、生产效率"],
                  ["04", "机制与数据", "MECHANICS", "游戏规则、数值与测试"],
                ].map(([n, title, en, desc]) => (
                  <div key={n} className="group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:border-[#54D6C5]/40 hover:bg-[#54D6C5]/[0.04]">
                    <div className="text-sm font-semibold text-[#54D6C5]">{n}</div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{title}</div>
                      <div className="mt-1 text-[10px] tracking-wider text-slate-600">{en}</div>
                    </div>
                    <div className="hidden text-xs text-slate-500 sm:block">{desc}</div>
                    <div className="text-slate-600 transition group-hover:text-[#54D6C5]">↗</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-[#54D6C5]/[0.07] p-5">
                <div className="text-xs text-[#54D6C5]">OUR PRINCIPLE</div>
                <div className="mt-2 text-sm font-medium">
                  版本明确 · 来源清晰 · 结论可验证
                </div>
                <div className="mt-2 text-xs leading-5 text-slate-500">
                  区分官方资料、游戏实测和玩家经验，不把推测当成事实。
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="guides" className="border-t border-white/[0.07] bg-[#0E1721]">
        <div className="mx-auto max-w-[1380px] px-5 py-20 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs tracking-[0.2em] text-[#54D6C5]">EXPLORE KNOWLEDGE</div>
              <h2 className="mt-3 text-3xl font-bold">攻略资料</h2>
              <p className="mt-3 text-sm text-slate-500">从具体问题出发，找到真正有用的信息。</p>
            </div>
            <a href="#" className="text-sm text-[#54D6C5]">全部资料 →</a>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {guides.map((guide) => (
              <article key={guide.number} className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#142331] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#54D6C5]/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.16em] text-[#54D6C5]">{guide.category}</span>
                  <span className="text-2xl font-light text-white/15">{guide.number}</span>
                </div>
                <h3 className="mt-8 text-xl font-semibold leading-8 transition group-hover:text-[#54D6C5]">{guide.title}</h3>
                <p className="mt-4 min-h-12 text-sm leading-7 text-slate-400">{guide.description}</p>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                  <span className="rounded-md bg-[#54D6C5]/10 px-2.5 py-1.5 text-xs text-[#54D6C5]">{guide.tag}</span>
                  <span className="text-xs text-slate-500">{guide.version}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-[1380px] px-5 py-20 lg:px-10">
        <div className="mb-10">
          <div className="text-xs tracking-[0.2em] text-[#54D6C5]">BUILT FOR PLAYERS</div>
          <h2 className="mt-3 text-3xl font-bold">玩家工具</h2>
          <p className="mt-3 text-sm text-slate-500">让资料不仅能阅读，也能真正帮助游戏决策。</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {tools.map((tool) => (
            <div key={tool.number} className="group rounded-xl border border-white/[0.08] bg-[#111E2A] p-6 transition hover:border-[#54D6C5]/40">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600">{tool.number} / TOOL</span>
                <span className="text-3xl text-[#54D6C5]">{tool.symbol}</span>
              </div>
              <h3 className="mt-7 text-lg font-semibold">{tool.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{tool.desc}</p>
              <div className="mt-7 text-xs text-[#54D6C5]">功能建设中 ↗</div>
            </div>
          ))}
        </div>
      </section>

      <section id="community" className="border-t border-white/[0.07] bg-[#0E1721]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <div className="text-xs tracking-[0.2em] text-[#54D6C5]">PLAYER COMMUNITY</div>
            <h2 className="mt-3 text-2xl font-bold">策略不止一种，经验值得分享。</h2>
            <p className="mt-3 text-sm text-slate-500">这里将成为玩家交流、投稿和分享实战经验的地方。</p>
          </div>
          <a href="#" className="w-fit rounded-lg border border-[#54D6C5]/40 px-5 py-3 text-sm text-[#54D6C5] transition hover:bg-[#54D6C5] hover:text-[#0B121A]">
            社区即将开放 →
          </a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1380px] flex-col gap-3 px-5 py-8 text-xs text-slate-600 sm:flex-row sm:justify-between lg:px-10">
        <span>© 2026 STRATEGY HUB</span>
        <span>为钢铁雄心4玩家打造的战略资料平台</span>
        <span>非官方社区项目，与 Paradox Interactive 无隶属关系。</span>
      </footer>
    </main>
  );
}
