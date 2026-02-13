import { useEffect, useState } from "react";
import { getNews } from "../services/newsApi";
import NewsCard from "../components/NewsCard";
import CategoryFilter from "../components/CategoryFilter";
import TrendingTags from "../components/TrendingTags";
import Loader from "../components/Loader";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getNews(category).then((data) => {
      setArticles(data);
      setLoading(false);
    });
  }, [category]);

  return (
    <div className="container">
      {/* HERO */}
      <div className="hero my-4">
        <h1>Stay Updated</h1>
        <p>Real-time news from trusted Indian sources</p>
      </div>

      {/* CATEGORY */}
      <CategoryFilter
        category={category}
        setCategory={setCategory}
      />

      {/* TAGS */}
      <TrendingTags articles={articles} />

      {/* CONTENT */}
      {loading ? (
        <Loader />
      ) : articles.length === 0 ? (
        <p className="text-center text-muted mt-4">
          No news available for this category
        </p>
      ) : (
        <div className="row fade-in">
          {articles.map((news, i) => (
            <NewsCard key={i} news={news} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
