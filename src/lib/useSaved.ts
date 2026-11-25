"use client";

import { useCallback, useEffect, useState } from "react";
import type { ThemeMovie } from "@/data/themes";

// 1차 FEELM의 찜 저장 방식을 옮겼다: 로그인 없이 이 브라우저(localStorage)에만 저장한다.
// /theme, /saved, /profile이 같은 키를 읽어서 한 화면에서 찜하면 다른 화면에도 반영된다.
export type SavedMovie = ThemeMovie & { savedAt: number };

const KEY = "feelm2:saved";
const EVENT = "feelm2:saved-change"; // 같은 탭 안의 다른 컴포넌트에 알리기 (storage 이벤트는 다른 탭에만 온다)

function read(): SavedMovie[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as SavedMovie[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return []; // 사생활 보호 모드 등에서 막히면 빈 목록
  }
}

function write(list: SavedMovie[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // 저장이 막혀도 화면 상태는 유지한다
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useSaved() {
  const [saved, setSaved] = useState<SavedMovie[]>([]);
  const [hydrated, setHydrated] = useState(false); // 서버 렌더와 첫 화면이 어긋나지 않게, 읽기 전에는 뼈대를 보여 준다

  useEffect(() => {
    const sync = () => setSaved(read());
    sync();
    setHydrated(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isSaved = useCallback((id: number) => saved.some((m) => m.id === id), [saved]);

  const toggleSave = useCallback((m: ThemeMovie) => {
    const prev = read();
    const next = prev.some((x) => x.id === m.id) ? prev.filter((x) => x.id !== m.id) : [{ ...m, savedAt: Date.now() }, ...prev];
    setSaved(next);
    write(next);
  }, []);

  return { saved, hydrated, isSaved, toggleSave };
}
