import { useNavigate } from "react-router-dom";

const categoryColors = {
  Technology: "bg-indigo-600",
  Productivity: "bg-sky-600",
  Design: "bg-fuchsia-600",
};

export default function PostCard({ post }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/posts/${post.id}`);
  };

  const handleReadMoreClick = (e) => {
    // Card'ning umumiy onClick'i qayta ishga tushib ketmasligi uchun bubbling to'xtatiladi
    e.stopPropagation();
    navigate(`/posts/${post.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="cursor-pointer rounded-xl border border-gray-200 overflow-hidden bg-white hover:shadow-lg transition-shadow duration-200"
    >
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover"
        />
        <span
          className={`absolute top-3 left-3 text-white text-xs font-medium px-2 py-1 rounded-md ${
            categoryColors[post.category] || "bg-gray-600"
          }`}
        >
          {post.category}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
          <span>📅</span>
          <span>{post.date}</span>
        </div>

        <h3 className="font-semibold text-gray-900 mb-1.5">{post.title}</h3>
        <p className="text-sm text-gray-500 mb-3 leading-relaxed">
          {post.description}
        </p>

        <button
          onClick={handleReadMoreClick}
          className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          Read more
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
