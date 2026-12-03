/**
 * 地域単位、年単位の年齢構成のデータを返します。
 */

type PopulationResp = {
  message: string | null;
  result: {
    boundaryYear: number;
    data: {
      label: string;
      data: { year: number; value: number; rate?: number }[];
    }[];
  };
};

export default defineEventHandler(async (event) => {
  const { apiKey, apiBase } = useRuntimeConfig(event);

  // 47都道府県に数値1~47が振られている
  const prefCode = Number(getQuery(event).prefCode);
  // prefCodeが47都道府県外であればエラー
  if (!Number.isInteger(prefCode) || prefCode > 47 || prefCode < 1) {
    throw createError({ statusCode: 400, statusMessage: "prefCodeが不正" });
  }
  const path = `${apiBase}/population/composition/perYear?prefCode=${prefCode}`;
  const data: PopulationResp = await $fetch(path, {
    headers: {
      "X-API-KEY": apiKey,
      "User-Agent": "population-by-prefecture/1.0", // これが無いとBEのCloudFrontにボットとしてはじかれる
    },
  });
  return data;
});
