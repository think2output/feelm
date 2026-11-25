"use client";

import { useRouter } from "next/navigation";
import PhoneFrame from "@/components/theme/PhoneFrame";
import ProfileView from "@/components/theme/ProfileView";
import { useSaved } from "@/lib/useSaved";

// 내 정보 단독 화면
export default function ProfilePage() {
  const router = useRouter();
  const { saved } = useSaved();
  return (
    <PhoneFrame>
      <ProfileView savedCount={saved.length} onNavigate={(id) => router.push(`/${id}`)} />
    </PhoneFrame>
  );
}
