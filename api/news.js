export default async function handler(req, res) {
  // API KEY 가져오기
  const API_KEY = process.env.GNEWS_API_KEY;

  // 검색어와 카테고리 가져오기
  const { category, q } = req.query;

  let url;

  // 검색어가 있으면 검색 뉴스
  if (q) {
    url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(q)}&lang=ko&apikey=${API_KEY}`;
  } else {
    // 검색어가 없으면 카테고리 뉴스
    url = `https://gnews.io/api/v4/top-headlines?category=${category || "general"}&lang=ko&apikey=${API_KEY}`;
  }

  // GNews에 뉴스 요청
  const response = await fetch(url);

  // 뉴스 데이터 가져오기
  const data = await response.json();

  // React로 뉴스 데이터 전달
  res.status(200).json(data);
}
