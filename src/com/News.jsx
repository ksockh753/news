import { useEffect, useState } from "react";

function News() {
  // 뉴스 저장
  const [news, setNews] = useState([]);

  // 검색어 저장
  const [search, setSearch] = useState("");

  // 뉴스 가져오기
  const getNews = async (category) => {
    const res = await fetch(`/api/news?category=${category}`);

    const data = await res.json();

    setNews(data.articles || []);
  };

  // 처음 화면에 전체 뉴스 보여주기
  useEffect(() => {
    getNews("general");
  }, []);

  // 뉴스 검색하기
  const searchNews = async () => {
    if (!search.trim()) {
      alert("검색어를 입력하세요.");
      return;
    }

    const res = await fetch(`/api/news?q=${encodeURIComponent(search)}`);

    const data = await res.json();

    setNews(data.articles || []);
  };

  return (
    <>
      <h2>오늘의 뉴스</h2>

      {/* 검색 */}
      <div className="search">
        <input
          type="text"
          placeholder="뉴스 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchNews();
            }
          }}
        />

        <button onClick={searchNews}>검색</button>
      </div>

      {/* 카테고리 */}
      <div>
        <button onClick={() => getNews("general")}>전체</button>

        <button onClick={() => getNews("business")}>경제</button>

        <button onClick={() => getNews("technology")}>기술</button>

        <button onClick={() => getNews("entertainment")}>연예</button>

        <button onClick={() => getNews("sports")}>스포츠</button>
      </div>

      {/* 뉴스 목록 */}
      <div className="list">
        {news.map((item, index) => {
          return (
            <div className="card" key={index}>
              <img src={item.image} alt={item.title} />

              <p>{item.title}</p>

              <p>{item.description}</p>

              <p>{item.source?.name}</p>

              <a href={item.url} target="_blank" rel="noopener noreferrer">
                자세히보기
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default News;
