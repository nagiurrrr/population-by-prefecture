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
    headers: {
      "X-API-KEY": apiKey,
      "User-Agent": "population-by-prefecture/1.0", // これが無いとBEのCloudFrontにボットとしてはじかれる
    },
  });
  return data;
});
