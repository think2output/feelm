"use client";

import PhoneFrame from "@/components/theme/PhoneFrame";
import ThemeView from "@/components/theme/ThemeView";
import { useSaved } from "@/lib/useSaved";

// 테마별 영화 단독 화면. 하트를 누르면 /saved와 같은 찜 목록에 저장된다.
// 다른 화면의 탭으로 붙일 때는 ThemeView만 가져다 쓴다.
export default function ThemePage() {
  const { isSaved, toggleSave } = useSaved();
  return (
    <PhoneFrame>
      <ThemeView isSaved={isSaved} onToggleSave={toggleSave} />
    </PhoneFrame>
  );
}
