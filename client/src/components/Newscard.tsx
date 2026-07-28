import type { News } from "../types/news";

interface Props {
  news: News;
}

const NewsCard = ({ news }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col">

      <img
        src={news.image_url || "https://placehold.co/600x300?text=No+Image"}
        alt={news.title}
        className="w-full h-52 object-cover"
        onError={(e) => {
          e.currentTarget.src =
            "https://placehold.co/600x300?text=No+Image";
        }}
      />

      <div className="p-5 flex flex-col flex-1">

        <h2 className="text-xl font-bold mb-3 line-clamp-2">
          {news.title}
        </h2>

        <p className="text-gray-600 mb-4 line-clamp-4 flex-1">
          {news.description || "No description available."}
        </p>

        <div className="mb-4">
          <p className="text-sm text-gray-500">
            <strong>Publisher:</strong>{" "}
            {news.publisher?.name || "Unknown"}
          </p>

          <p className="text-sm text-gray-500">
            {new Date(news.published_utc).toLocaleDateString()}
          </p>
        </div>

        <a
          href={news.article_url}
          target="_blank"
          rel="noreferrer"
          className="bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg transition"
        >
          Read Full Article →
        </a>

      </div>

    </div>
  );
};

export default NewsCard;