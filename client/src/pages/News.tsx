import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import NewsCard from "../components/Newscard";
import { getNews } from "../services/api";
import type { News } from "../types/news";

const NewsPage = () => {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await getNews();

        console.log("News API Response:", data);
        console.log("News Count:", data.length);

        setNews(data);
      } catch (error) {
        console.error("News Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">
        📰 Market News
      </h1>

      <p className="mb-6 text-gray-500">
        Total Articles: {news.length}
      </p>

      {news.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-600">
            No News Available
          </h2>

          <p className="mt-3 text-gray-500">
            Please try again later.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <NewsCard
              key={item.id}
              news={item}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsPage;