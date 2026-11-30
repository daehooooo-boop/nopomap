import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { yearsInBusiness, type Store } from "@/lib/nopo";
import { SITE, ldScript, regions } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";

// 지역별 목록 페이지: 지도(JS)를 못 읽는 검색엔진·AI도 가게 이름과 주소를 글자로 읽을 수 있게 정적으로 만든다
export const dynamicParams = false;

export function generateStaticParams() {
  return regions().map((r) => ({ sido: r.slug }));
}

const find = (slug: string) => regions().find((r) => r.slug === decodeURIComponent(slug));
const menuOf = (s: Store) => (s.signatureMenu.length ? s.signatureMenu.join(", ") : s.mainBusiness || s.category);
const kakao = (s: Store) => s.kakaoPlaceUrl ?? `https://map.kakao.com/?q=${encodeURIComponent(`${s.sigungu} ${s.name}`)}`;

export async function generateMetadata({ params }: { params: Promise<{ sido: string }> }): Promise<Metadata> {
  const r = find((await params).sido);
  if (!r) return {};
  return {
    title: `${r.sido} 노포 맛집 ${r.stores.length}곳`,
    description: `${r.sido}에서 30년 넘게 한자리를 지켜 온 노포 ${r.stores.length}곳을 시·군·구별로 모았어요. 백년가게와 서울미래유산 식당의 대표 메뉴와 주소를 확인하세요.`,
    alternates: { canonical: `/region/${r.slug}` },
  };
}

export default async function RegionPage({ params }: { params: Promise<{ sido: string }> }) {
  const r = find((await params).sido);
  if (!r) notFound();

  const bySigungu = new Map<string, Store[]>();
  for (const s of r.stores) bySigungu.set(s.sigungu, [...(bySigungu.get(s.sigungu) ?? []), s]);
  const groups = [...bySigungu.entries()].sort((a, b) => a[0].localeCompare(b[0], "ko"));
  const others = regions().filter((x) => x.slug !== r.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${r.sido} 노포 ${r.stores.length}곳`,
    numberOfItems: r.stores.length,
    itemListElement: r.stores.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": s.category === "카페" ? "CafeOrCoffeeShop" : "Restaurant",
        name: s.name,
        servesCuisine: menuOf(s),
        ...(s.address ? { address: { "@type": "PostalAddress", streetAddress: s.address, addressRegion: s.sido, addressCountry: "KR" } } : {}),
        ...(s.openYear ? { foundingDate: String(s.openYear) } : {}),
        hasMap: kakao(s),
      },
    })),
  };

  return (
    <div className="min-h-dvh bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />
      <main className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pt-6 pb-10">
        <Link href="/" className="text-sm text-accent">
          ← {SITE.name} 지도로 보기
        </Link>
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight">
            {r.sido} 노포 {r.stores.length}곳
          </h1>
          <p className="text-[15px] leading-relaxed">
            {r.sido}에서 30년 넘게 한자리를 지켜 온 노포를 시·군·구별로 모았어요. 백년가게와 서울미래유산·오래가게로 지정된 곳이에요. 방문 전 지도 앱에서 영업
            여부를 확인해 주세요.
          </p>
        </header>

        {groups.map(([sigungu, list]) => (
          <section key={sigungu} className="flex flex-col gap-2">
            <h2 className="text-lg font-bold">
              {sigungu} <span className="text-sm font-normal text-muted">{list.length}곳</span>
            </h2>
            <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
              {list.map((s) => {
                const y = yearsInBusiness(s.openYear);
                return (
                  <li key={s.id} className="flex flex-col gap-0.5 px-4 py-3">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <a href={kakao(s)} target="_blank" rel="noreferrer" className="font-semibold">
                        {s.name}
                      </a>
                      <span className="text-sm text-muted">{menuOf(s)}</span>
                    </div>
                    <p className="text-sm text-muted">
                      {s.designations.join(" · ")}
                      {s.openYear ? ` · ${s.openYear}년 개업(${y}년차)` : ""}
                    </p>
                    {s.address && <p className="text-sm">{s.address}</p>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <nav aria-label="다른 지역" className="flex flex-col gap-2">
          <h2 className="text-lg font-bold">다른 지역 노포</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {others.map((x) => (
              <li key={x.slug}>
                <Link href={`/region/${x.slug}`} className="inline-block rounded-full border border-line bg-surface px-3 py-1.5">
                  {x.sido} {x.stores.length}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
