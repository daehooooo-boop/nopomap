import Link from "next/link";
import { SITE, SOURCES } from "@/lib/site";

/** 출처·고지·만든 사람. 지도 목록 아래와 정적 페이지에 같이 쓴다 */
export default function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`mx-auto flex max-w-3xl flex-col gap-1.5 px-4 pt-6 pb-10 text-[11px] leading-relaxed text-muted ${className}`}>
      <p>
        데이터:{" "}
        {SOURCES.map((s, i) => (
          <span key={s.url}>
            {i > 0 && ", "}
            <a href={s.url} target="_blank" rel="noreferrer" className="underline">
              {s.name}
            </a>
            ({s.by})
          </span>
        ))}
        . 지도: 카카오맵. 업력은 올해 기준으로 계산하고, 영업 여부는 확인하지 못했어요.
      </p>
      <p>백년가게·서울시와 제휴하지 않은 개인 프로젝트예요. 가게 이름과 상표는 각 가게의 것이에요.</p>
      <p className="flex flex-wrap gap-x-2">
        <Link href="/about" className="underline">
          소개·FAQ
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/about#privacy" className="underline">
          개인정보·고지
        </Link>
        <span aria-hidden="true">·</span>
        <span>
          {SITE.copyright} ·{" "}
          <a href={SITE.creator.url} rel="author" className="underline">
            Rey.K가 만든 작은 서비스
          </a>
        </span>
      </p>
    </footer>
  );
}
