/**
 * Staff부문 하위 조직 묶음 — 대시보드 개발안 맨 아래에 적힌 매핑 기준.
 *
 * 원장(large_org)에는 열몇 개로 흩어져 있어 그대로 세우면 표가 너무 길어진다.
 * 대시보드와 EVCS 상세 엑셀이 같은 기준으로 묶도록 여기 한 곳에 둔다.
 */
export const STAFF_USE = "6. Staff부문";

/**
 * 본사 보고용 부문 차례. 2026-10월 조직 개편으로 IT사업부가 맨 앞에 들어오며 원장의 번호가 한 칸씩 밀렸다
 * (1~9월 실적·26년 예산은 '1. 사업 그룹 … 5. Staff부문', 10월 실적은 '1. IT사업부 … 6. Staff부문').
 * 번호가 다르면 같은 부문이 누계·예산에서 두 줄로 갈라지므로, 읽을 때 번호를 떼고 이 차례로 다시 붙인다.
 */
export const HQ_USE_ORDER = ["IT사업부", "사업 그룹", "개발 그룹", "SCM 부문", "Media그룹", "Staff부문"];

/** 원장의 보고용(report_use_re) -> 번호를 새 차례로 맞춘 이름. 본사 부문이 아니면(법인 코드·'실적 제외' 등) 그대로 둔다. */
export function normalizeHqUse(use: string | null): string | null {
  if (!use) return use;
  const name = use.replace(/^\d+\.\s*/, "");
  const i = HQ_USE_ORDER.indexOf(name);
  return i < 0 ? use : `${i + 1}. ${name}`;
}

/** 보고에서 세우는 차례. */
export const PREFERRED_STAFF_SUBORG_ORDER = ["CEO", "Staff(CEO)", "경영지원실", "HR실"];

export const STAFF_SUBORG_MEMBERS: Record<string, string[]> = {
  "CEO": ["CEO"],
  "Staff(CEO)": ["EVCS부문장", "IT팀", "Staff(CEO)", "법무팀", "회계팀", "투자관리팀"],
  "경영지원실": ["경영지원실", "재무팀", "경영관리팀"],
  "HR실": ["HR실장", "HR팀", "업무지원팀"],
};

const STAFF_SUBORG_OF = new Map<string, string>(
  Object.entries(STAFF_SUBORG_MEMBERS).flatMap(([group, members]) => members.map((m) => [m, group] as const))
);

/** 원장의 조직 이름 -> 보고에서 세우는 묶음 이름. 기준에 없는 이름은 그대로 둔다. */
export function staffGroupOf(largeOrg: string): string {
  return STAFF_SUBORG_OF.get(largeOrg) ?? largeOrg;
}

/** 정렬용 — 기준에 없는 묶음은 뒤로 민다. */
export function staffRank(group: string): number {
  const i = PREFERRED_STAFF_SUBORG_ORDER.indexOf(group);
  return i < 0 ? PREFERRED_STAFF_SUBORG_ORDER.length : i;
}
