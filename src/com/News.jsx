import { useEffect, useState } from "react";

function News() {
  const [news, setNews] = useState([]);

  const getNews = async (category) => {
    const url = `/api/news?category=${category}`;

    const res = await fetch(url);

    const data = await res.json();

    setNews(data.articles);
  };

  useEffect(() => {
    getNews("general");
  }, []);

  return (
    <>
      <h2>오늘의 뉴스</h2>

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
