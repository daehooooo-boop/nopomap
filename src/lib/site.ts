import { STORES, type Store } from "@/lib/nopo";

export const SITE = {
  name: "노포맵",
  nameEn: "Nopo Map",
  tagline: "전국 노포 지도",
  description: "30년, 50년, 70년, 100년을 지켜 온 전국 노포 989곳을 지역과 업력으로 골라 지도와 목록으로 찾아보세요. 백년가게, 서울미래유산 식당을 한곳에 모았어요.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nopomap.reyfarm.app",
  keywords: ["노포", "노포 맛집", "노포 지도", "백년가게", "백년가게 맛집", "서울미래유산 식당", "오래된 식당", "전국 노포"],
  creator: { name: "Rey.K", fullName: "김대호", url: "https://reyfarm.app" },
  copyright: "© 2026 reyFarm",
} as const;

/** 데이터 출처. 화면·/about·llms.txt가 같은 목록을 쓴다 */
export const SOURCES = [
  {
    name: "전국 백년가게 지정리스트",
    by: "소상공인시장진흥공단 · 공공데이터포털",
    url: "https://www.data.go.kr/data/15132695/fileData",
  },
  { name: "서울미래유산 속 식당 50", by: "내 손안에 서울(서울특별시)", url: "https://mediahub.seoul.go.kr/archives/2002958" },
  { name: "오래가게@서남권", by: "내 손안에 서울(서울특별시)", url: "https://mediahub.seoul.go.kr/archives/1251442" },
] as const;

/** 지역 페이지 주소용 영문 이름. 목록에 없는 시·도는 한글 그대로 쓴다 */
const SIDO_SLUG: Record<string, string> = {
  서울특별시: "seoul",
  부산광역시: "busan",
  대구광역시: "daegu",
  인천광역시: "incheon",
  광주광역시: "gwangju",
  대전광역시: "daejeon",
  울산광역시: "ulsan",
  세종특별자치시: "sejong",
  경기도: "gyeonggi",
  강원특별자치도: "gangwon",
  충청북도: "chungbuk",
  충청남도: "chungnam",
  전북특별자치도: "jeonbuk",
  전라남도: "jeonnam",
  전남광주통합특별시: "jeonnam-gwangju",
  경상북도: "gyeongbuk",
  경상남도: "gyeongnam",
  제주특별자치도: "jeju",
};

export const sidoSlug = (sido: string) => SIDO_SLUG[sido] ?? sido;

export function regions(): { sido: string; slug: string; stores: Store[] }[] {
  const by = new Map<string, Store[]>();
  for (const s of STORES) by.set(s.sido, [...(by.get(s.sido) ?? []), s]);
  return [...by.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([sido, stores]) => ({ sido, slug: sidoSlug(sido), stores }));
}

export const FAQ = [
  {
    q: "노포는 어떤 가게인가요?",
    a: "오랜 세월 한자리를 지키며 영업해 온 가게를 말해요. 노포맵은 중소벤처기업부가 30년 이상 운영한 우수 소상공인에게 주는 '백년가게'와 서울시가 지정한 서울미래유산·오래가게 식당을 모았어요.",
  },
  {
    q: "몇 곳이 들어 있나요?",
    a: "전국 989곳이에요. 백년가게 948곳, 서울미래유산 식당 38곳, 오래가게 3곳이고 서울, 경기, 경북, 경남 순으로 많아요.",
  },
  {
    q: "업력은 어떻게 계산하나요?",
    a: "개업연도를 아는 가게는 '올해 − 개업연도 + 1'년차로 계산해 30년, 50년, 70년, 100년 단계로 나눠요. 개업연도가 없는 백년가게는 지정 조건에 따라 30년 이상으로 표시해요.",
  },
  {
    q: "지금도 영업 중인가요?",
    a: "공공데이터와 기사에 실린 정보를 바탕으로 해서 폐업·이전 여부는 확인하지 못했어요. 방문 전 카카오맵이나 네이버 지도에서 영업 정보를 확인해 주세요.",
  },
  {
    q: "무료인가요?",
    a: "네, 회원가입이나 로그인 없이 무료로 쓸 수 있어요. Rey.K가 만든 개인 프로젝트이고 백년가게·서울시와 제휴하지 않았어요.",
  },
] as const;

export const ldScript = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
