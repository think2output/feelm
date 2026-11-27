import { notFound } from "next/navigation";
import V1App from "@/components/v1/V1App";
import { ERROR_STATES, type ErrorKind } from "@/data/v1";

export function generateStaticParams() {
  return ERROR_STATES.map((st) => ({ kind: st.kind }));
}

// 오류 상태 하나로 시작한 v1 화면 · 모바일만. 넓은 화면에서도 390px 폰 틀 안에서 본다
export default async function StateMobilePage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!ERROR_STATES.some((st) => st.kind === kind)) notFound();
  return <V1App demo={kind as ErrorKind} />;
}
