"use client";

import { useRouter } from "next/navigation";
import PhoneFrame from "@/components/theme/PhoneFrame";
import SavedView from "@/components/theme/SavedView";
import { useSaved } from "@/lib/useSaved";

// 찜한 영화 단독 화면. /theme에서 하트를 누른 영화가 여기에 쌓인다.
export default function SavedPage() {
  const router = useRouter();
  const { saved, hydrated, toggleSave } = useSaved();
  return (
    <PhoneFrame>
      <SavedView hydrated={hydrated} saved={saved} onToggleSave={toggleSave} onBrowse={() => router.push("/theme")} />
    </PhoneFrame>
  );
}
