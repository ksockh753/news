import { useEffect, useState } from "react";

function News() {
  const API_KEY = import.meta.env.VITE_APIKEY;
  //   console.log(API_KEY);

  const [news, setNews] = useState([]);

  const [search, setSearch] = useState("");

  const getNews = async (category) => {
    // console.log(category);

    const res = await fetch(
      `https://gnews.io/api/v4/top-headlines?category=${category}&lang=ko&apikey=${API_KEY}`,
    );
    const data = await res.json();
    // console.log(data);

    setNews(data.articles);
    // console.log("오류", res.status);
    // console.log("오류", res.errors);
  };

  //  getNews();

  useEffect(() => {
    getNews("general");
  }, []);

  const searchNews = async () => {
    const res = await fetch(
      `https://gnews.io/api/v4/search?q=${search}&lang=ko&apikey=${API_KEY}`,
    );
    const data = await res.json();
    console.log(data);
    setNews(data.articles);
  };

  return (
    <>
      <h2>오늘의 뉴스</h2>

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
        {/* 검색 버튼 (추가) */}
        <button onClick={searchNews}>검색</button>
      </div>
      <div>
        <button onClick={() => getNews("general")}>전체</button>
        <button onClick={() => getNews("business")}>경제</button>
        <button onClick={() => getNews("technology")}>기술</button>
        <button onClick={() => getNews("entertainment")}>연예</button>
        <button onClick={() => getNews("sports")}>스포츠</button>
      </div>
      <div className="list">
        {news.map((item, index) => {
          // console.log(item);
          return (
            <div className="card" key={index}>
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
              <p>{item.description}</p>

              <p>{item.source.name}</p>
              <a href={item.url} target="_blank">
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
