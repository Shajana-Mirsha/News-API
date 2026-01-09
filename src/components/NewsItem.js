import React from "react";

const NewsItem = ({ title, description, image, url }) => {
  return (
    <div
      onClick={() => window.open(url, "_blank")}
      style={{
        border: "1px solid #ddd",
        padding: "12px",
        cursor: "pointer",
        borderRadius: "6px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={
          image ||
          "https://ichef.bbci.co.uk/news/1024/branded_news/a68f/live/3af67db0-e429-11f0-b67b-690eb873de1b.jpg"
        }
        alt="News"
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "4px",
        }}
      />
      <h4>{title}</h4>
      <p>{description || "No description available."}</p>
    </div>
  );
};

export default NewsItem;
