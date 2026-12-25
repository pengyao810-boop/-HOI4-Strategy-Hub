
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/guides";
import GuideFilter from "./guide-filter";
const categories = {
  country: {
    title: "国家攻略",
    english: "NATIONAL FOCUS",
    description: "国家路线、国家特色与国策规划。",
  },
  army: {
    title: "陆军攻略",
    english: "ARMY",
    description: "陆军师编制、战术选择与陆战机制。",
  },
  navy: {
    title: "海军攻略",
    english: "NAVY",
    description: "舰船设计、舰队编组与海战机制。",
  },
  air: {
    title: "空军攻略",
    english: "AIR FORCE",
    description: "战斗机、轰炸机与制空权争夺。",
  },
  industry: {
    title: "工业攻略",
    english: "INDUSTRY",
    description: "工厂建设、资源管理与生产效率。",
  },
  focus: {
    title: "国策攻略",
    english: "NATIONAL FOCUS TREE",
    description: "国策路线、决策选择与发展规划。",
  },
};

type CategorySlug = keyof typeof categories;

export function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({ slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in categories)) {
    notFound();
  }

  const category = categories[slug as CategorySlug];

  const categoryGuides = guides.filter((guide) => {
    if (slug === "country") return guide.category === "国家攻略";
    if (slug === "army") return guide.category === "军事系统";
    if (slug === "navy") return guide.category === "海军攻略";
    if (slug === "air") return guide.category === "空军攻略";
    if (slug === "industry") return guide.category === "游戏机制";
    if (slug === "focus") return guide.category === "国策攻略";
    return false;
  });

  return (
    <main className="min-h-screen bg-[#0B121A] px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/categories"
          className="text-sm text-[#A9BAC8] transition hover:text-[#54D6C5]"
        >
          ← 返回攻略分类
        </Link>

        <div className="mt-12 border-b border-white/10 pb-10">
          <p className="text-xs tracking-[0.3em] text-[#54D6C5]">
            KNOWLEDGE CENTER / {category.english}
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight">
            {category.title}
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#A9BAC8]">
            {category.description}
          </p>

          <p className="mt-6 text-xs text-[#718596]">
            当前收录 {categoryGuides.length} 篇攻略
          </p>
        </div>

       <div className="mt-10">
  <GuideFilter guides={categoryGuides} />
</div>
<div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-xs tracking-widest text-[#718596]">
            HOI4 STRATEGY HUB
          </p>
          <p className="mt-3 text-sm text-[#A9BAC8]">
            版本明确 · 来源清晰 · 结论可验证
          </p>
        </div>
      </div>
    </main>
  );
}
