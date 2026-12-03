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

export default defineEventHandler(async () => {
  const { apiKey, apiBase } = useRuntimeConfig();

  const path = `${apiBase}/prefectures`;
  const data: PrefectureResp = await $fetch(path, {
    headers: { "X-API-KEY": apiKey },
  });
  return data;
});
