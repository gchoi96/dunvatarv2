import { apiFetch, FETCH_METHOD } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";

import { FromCharacterResponse } from "@/types/model/FromCharacter";
import { useMutation } from "@tanstack/react-query";

export function useCharacterSearch(server: string, nickname: string) {
  return useMutation({
    mutationKey: [QUERY_KEYS.CHARACTER_SEARCH, server, nickname],
    mutationFn: async () => {
      const response = await getCharacterSearch(server, nickname);
      return response;
    },
    retry: 0,
  });
}

const getCharacterSearch = async (server: string, nickname: string) => {
  const timeout = 8000;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  const response = await apiFetch<FromCharacterResponse>(
    `look/from-character`,
    {
      method: FETCH_METHOD.POST,
      body: {
        server,
        nickname,
      },
      signal: controller.signal,
    }
  );
  clearTimeout(id);
  return response;
};
