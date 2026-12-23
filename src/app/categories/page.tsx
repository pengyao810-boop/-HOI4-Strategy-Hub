
import Link from "next/link";
import { guides } from "@/data/guides";

const categories = [
  {
    number: "01",
    title: "国家攻略",
    english: "NATIONAL FOCUS",
    description: "国家路线、国策规划与发展思路。",
    slug: "country",
  },
  {
    number: "02",
    title: "陆军攻略",
    english: "ARMY",
    description: "陆军编制、战术选择与陆战机制。",
    slug: "army",
  },
  {
    number: "03",
    title: "海军攻略",
    english: "NAVY",
    description: "舰船设计、舰队编组与海战机制。",
    slug: "navy",
  },
  {
    number: "04",
    title: "空军攻略",
    english: "AIR FORCE",
    description: "战斗机、轰炸机与制空权争夺。",
    slug: "air",
  },
  {
    number: "05",
    title: "工业攻略",
    english: "INDUSTRY",
    description: "工厂建设、资源管理与生产效率。",
    slug: "industry",
  },
  {
    number: "06",
    title: "国策攻略",
    english: "FOCUS TREE",
    description: "国策路线、决策选择与发展规划。",
    slug: "focus",
  },
];

function getGuideCount(slug: string) {
  const categoryMap: Record<string, string> = {
    country: "国家攻略",
    army: "军事系统",
    navy: "海军攻略",
    air: "空军攻略",
    industry: "游戏机制",
    focus: "国策攻略",
  };

  return guides.filter(
    (guide) => guide.category === categoryMap[slug]
  ).length;
}

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-[#0B121A] px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm text-[#A9BAC8] transition hover:text-[#54D6C5]"
        >
          ← 返回首页
        </Link>

        <div className="mt-12">
          <p className="text-xs tracking-[0.3em] text-[#54D6C5]">
            KNOWLEDGE CENTER
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight">
            战略资料总览
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#A9BAC8]">
            从国家路线到军事编制，从工业体系到游戏机制，逐步建立完整的钢铁雄心4知识库。
          </p>

          <p className="mt-6 text-xs tracking-widest text-[#718596]">
            HUB / 001
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group rounded-xl border border-white/10 bg-[#142331] p-7 transition hover:-translate-y-1 hover:border-[#54D6C5]/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-light text-[#54D6C5]">
                  {category.number}
                </span>
                <span className="text-sm text-[#718596] transition group-hover:text-[#54D6C5]">
                  ↗
                </span>
              </div>

              <h2 className="mt-8 text-xl font-semibold">
                {category.title}
              </h2>

              <p className="mt-2 text-xs tracking-widest text-[#54D6C5]">
                {category.english}
              </p>

              <p className="mt-5 text-sm leading-7 text-[#A9BAC8]">
                {category.description}
              </p>

              <div className="mt-7 border-t border-white/10 pt-4 text-xs text-[#718596]">
                当前收录 {getGuideCount(category.slug)} 篇攻略
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-xs tracking-widest text-[#54D6C5]">
            OUR PRINCIPLE
          </p>

          <h2 className="mt-4 text-xl font-semibold">
            版本明确 · 来源清晰 · 结论可验证
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#A9BAC8]">
            区分官方资料、游戏实测和玩家经验，不把推测当成事实。
          </p>
        </div>
      </div>
    </main>
  );
}
