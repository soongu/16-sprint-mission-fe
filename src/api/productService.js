const BASE_URL = "https://panda-market-api.vercel.app";

export async function getProductList(
  page = 1,
  pageSize = 10,
  keyword = "",
  orderBy = "recent"
) {
  const url =
    `${BASE_URL}/products?page=${page}&pageSize=${pageSize}&keyword=${keyword}&orderBy=${orderBy}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`상품 목록 조회 실패: ${response.status}`);
  }

  return response.json();
}
