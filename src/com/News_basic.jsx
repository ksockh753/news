import { useEffect, useState } from "react";

function News2() {
  const API_KEY = import.meta.env.VITE_APIKEY;
  //   console.log(API_KEY);

  const [news, setNews] = useState([]);

  const getNews = async () => {
    const res = await fetch(
      `https://gnews.io/api/v4/top-headlines?category=business&lang=ko&apikey=${API_KEY}`,
    );
    const data = await res.json();
    // console.log(data);
    setNews(data.articles);
  };

  //  getNews();

  useEffect(() => {
    getNews();
  }, []);

  return (
    <>
      <h2>오늘의 뉴스</h2>
      <div>
        <button>전체</button>
        <button>경제</button>
        <button>기술</button>
        <button>연예</button>
        <button>스포츠</button>
      </div>
      <div className="list">
        {news.map((item) => {
          console.log(item);
          return (
            <div className="card">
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
export default News2;
