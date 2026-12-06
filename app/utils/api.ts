/** API呼び出し待機中をしている数、1つ以上ならアプリ全体で見てAPI呼び出し中となる */
const usePendingCount = () => useState("apiPendingCount", () => 0);

/** fetchのラッパー、$fetchにインターセプトのオプションを与える */
export const api = $fetch.create({
  onRequest: () => {
    usePendingCount().value++;
  },
  onResponse: () => {
    usePendingCount().value--;
  },
  onResponseError: () => {
    showError({ statusMessage: "データの取得に失敗" });
  },
  onRequestError: () => {
    usePendingCount().value--;
    showError({ statusMessage: "通信に失敗" });
  },
});

/** API呼び出し中か否か */
export const useApiLoading = () => computed(() => usePendingCount().value > 0);
