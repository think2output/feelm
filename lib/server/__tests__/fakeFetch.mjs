// 테스트용 가짜 fetch. 진짜 OpenAI·TMDB·Supabase를 부르지 않게 globalThis.fetch를 바꿔 끼운다.
// 맞는 route가 없으면 일부러 throw해서, 실수로 실제 네트워크에 나가는 일을 막는다.
export function installFakeFetch(routes) {
  const original = globalThis.fetch;
  const calls = [];

  globalThis.fetch = async (input, init = {}) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    let body;
    if (typeof init.body === "string") {
      try {
        body = JSON.parse(init.body);
      } catch {
        body = init.body;
      }
    }
    calls.push({ url, body });

    const route = routes.find((r) => r.match(url));
    if (!route) throw new Error(`fakeFetch: 일치하는 route 없음 (${url})`);
    return route.reply(url, init);
  };

  return {
    calls,
    restore() {
      globalThis.fetch = original;
    },
  };
}
