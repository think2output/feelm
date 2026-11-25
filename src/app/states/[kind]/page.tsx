import { notFound } from "next/navigation";
import V1App from "@/components/v1/V1App";
import { ERROR_STATES, type ErrorKind } from "@/data/v1";

export function generateStaticParams() {
  return ERROR_STATES.map((st) => ({ kind: st.kind }));
}

// 오류 상태 하나로 시작한 v1 화면. 화면 폭에 따라 웹·모바일 배치가 된다
export default async function StatePage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!ERROR_STATES.some((st) => st.kind === kind)) notFound();
  return <V1App web demo={kind as ErrorKind} />;
}
