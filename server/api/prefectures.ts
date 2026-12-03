/**
 * 都道府県に関する一覧データを返します。
 */

type PrefectureResp = {
  message: string | null;
  result: {
    prefCode: number;
    prefName: string;
  }[];
};

export default defineEventHandler(async (event) => {
  const { apiKey, apiBase } = useRuntimeConfig(event);

  const path = `${apiBase}/prefectures`;
  const data: PrefectureResp = await $fetch(path, {
    headers: { "X-API-KEY": apiKey },
  });
  return data;
});
