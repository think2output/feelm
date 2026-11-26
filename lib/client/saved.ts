"use client";

import { useCallback } from "react";
import { useStored } from "./storage";

// 찜한 영화. 로그인이 없어서 이 브라우저(localStorage)에만 저장한다 (v1 시안의 방식).
// 테마·찜·내 정보 탭이 같은 저장소를 읽어서, 한 화면에서 찜하면 다른 화면에도 바로 반영된다.
export type SavableMovie = { id: number; title: string; blurb: string; poster: string };
export type SavedMovie = SavableMovie & { savedAt: number };

const KEY = "feelm:saved";
const EMPTY: SavedMovie[] = [];

export function useSaved() {
  const [stored, save, ready] = useStored<SavedMovie[]>(KEY, EMPTY);
  const saved = Array.isArray(stored) ? stored : EMPTY; // 저장소 값이 망가져 있어도 화면은 동작하게

  const isSaved = useCallback((id: number) => saved.some((m) => m.id === id), [saved]);

  // 찜한 영화면 빼고, 아니면 맨 앞에 넣는다
  const toggleSave = useCallback(
    (m: SavableMovie) => {
      save(saved.some((x) => x.id === m.id) ? saved.filter((x) => x.id !== m.id) : [{ ...m, savedAt: Date.now() }, ...saved]);
    },
    [save, saved],
  );

  return { saved, ready, isSaved, toggleSave };
}
