"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// 브라우저 저장소(localStorage)에 값을 기억해 두는 훅. 로그인이 없어서 "내 OTT" 같은 값은 브라우저 단위로 기억한다.
// 서버에서 그릴 때와 브라우저 첫 그림이 어긋나지 않도록, 저장된 값은 브라우저에서 준비된 뒤(ready)에만 읽힌다.

const listeners = new Map<string, Set<() => void>>();

function subscribe(key: string, onChange: () => void) {
  const set = listeners.get(key) ?? new Set();
  listeners.set(key, set);
  set.add(onChange);
  // 다른 탭에서 바꾼 값도 따라간다
  const onStorage = (e: StorageEvent) => {
    if (e.key === key) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    set.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // 저장소 접근이 막힌 환경
  }
}

const noop = () => () => {};

/** [값, 저장 함수, 준비됐는지]. 저장된 값이 없거나 읽을 수 없으면 fallback을 돌려준다. */
export function useStored<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(
    useCallback((onChange) => subscribe(key, onChange), [key]),
    () => read(key),
    () => null,
  );
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  const value = useMemo<T>(() => {
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
    // fallback은 매번 새로 만들어질 수 있어 비교 대상에서 뺀다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw]);

  const save = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // 용량 초과·차단 시에는 기억하지 못할 뿐, 화면은 그대로 동작한다
      }
      listeners.get(key)?.forEach((fn) => fn());
    },
    [key],
  );

  return [value, save, ready] as const;
}
