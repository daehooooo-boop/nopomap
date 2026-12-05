import type { Metadata } from "next";
import Link from "next/link";
import { FAQ, SITE, SOURCES, ldScript } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "소개·자주 묻는 질문",
  description: "노포맵이 어떤 서비스인지, 노포 정보를 어디서 가져오는지, 업력 계산 방법과 개인정보·저작권 고지를 정리했어요.",
  alternates: { canonical: "/about" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const H2 = "text-lg font-bold tracking-tight";

export default function About() {
  return (
    <div className="min-h-dvh bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(faqLd)} />
      <main className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pt-6 pb-4 text-[15px] leading-relaxed">
        <Link href="/" className="text-sm text-accent">
          ← {SITE.name}
        </Link>

        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight">{SITE.name} 소개</h1>
          <p>
            노포맵은 30년, 50년, 70년, 100년을 지켜 온 전국 노포 989곳을 지역과 업력으로 골라 지도와 목록으로 보여 주는 무료 웹 서비스예요. 중소벤처기업부
            백년가게와 서울시 서울미래유산·오래가게 식당을 한곳에 모았어요.
          </p>
        </header>

        <section className="flex flex-col gap-3">
          <h2 className={H2}>자주 묻는 질문</h2>
          <dl className="flex flex-col gap-3">
            {FAQ.map((f) => (
              <div key={f.q} className="rounded-2xl border border-line bg-surface p-4">
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-1 text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className={H2}>데이터 출처</h2>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="underline">
                  {s.name}
                </a>{" "}
                ({s.by})
              </li>
            ))}
            <li>좌표와 장소 연결: 카카오 로컬 API. 지도: 카카오맵.</li>
            <li>가게 이름, 주소, 개업연도, 대표 메뉴 같은 사실 정보만 옮기고, 기사 본문과 사진은 싣지 않아요. 가게마다 출처를 표시해요.</li>
          </ul>
        </section>

        <section id="privacy" className="flex flex-col gap-2">
          <h2 className={H2}>개인정보</h2>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            <li>회원가입, 로그인, 입력 양식, 쿠키가 없고 이름·연락처 같은 개인정보를 수집하지 않아요.</li>
            <li>&lsquo;내 위치&rsquo; 버튼을 누르면 브라우저가 허락을 물은 뒤 위치를 지도에만 표시해요. 위치는 저장하거나 서버로 보내지 않아요.</li>
            <li>지도는 카카오맵을 불러와 보여 줘요. 지도를 쓰는 동안 카카오의 정책에 따라 접속 정보가 처리될 수 있어요.</li>
            <li>
              방문 수는 쿠키 없는 Vercel Web Analytics로 개인을 알아볼 수 없게 집계해요. 호스팅과 통계는 Vercel Inc.(미국)가 맡고 있어 접속 기록이 미국 등에서
              처리될 수 있어요.
            </li>
            <li>광고는 없어요. 광고를 붙이게 되면 이 페이지에 먼저 알려 드려요.</li>
            <li>
              운영자 공통 방침과 문의처는{" "}
              <a href="https://reyfarm.app/privacy/" className="underline">
                reyfarm.app/privacy
              </a>
              에 있어요.
            </li>
          </ul>
        </section>

        <section id="notice" className="flex flex-col gap-2">
          <h2 className={H2}>상표·저작권 고지</h2>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            <li>노포맵은 중소벤처기업부·소상공인시장진흥공단·서울특별시와 제휴하거나 승인받지 않은 개인 프로젝트예요.</li>
            <li>가게 이름과 상호는 각 가게의 것이에요. 공공데이터의 이용 조건에 따라 출처를 밝혀 사용해요.</li>
            <li>가게 주인이나 권리자께서 정보 수정이나 삭제를 원하시면 reyfarm.app의 안내로 알려 주세요. 확인 즉시 고칠게요.</li>
            <li>이 서비스의 글, 디자인, 코드는 {SITE.copyright}이에요.</li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
