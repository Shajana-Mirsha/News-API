import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const News = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

   fetch(
  `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=30&apiKey=${process.env.REACT_APP_NEWS_API_KEY}`
)
      .then((res) => res.json())
      .then((data) => {
        console.log(data.totalResults);
        setArticles(data.articles || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load news at the moment.");
        setLoading(false);
      });
  }, [category]);

  return (
    <div>
      <h2 style={{ textTransform: "capitalize" }}>{category} News</h2>

      {loading && <p>Loading news...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "15px",
        }}
      >
        {!loading &&
          articles.map((news, index) => (
            <NewsItem
              key={index}
              title={news.title}
              description={news.description}
              image={news.urlToImage}
              url={news.url}
            />
          ))}
      </div>
    </div>
  );
};

export default News;
