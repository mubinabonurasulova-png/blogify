import { useNavigate } from "react-router-dom";
import PostCard from "./PostCard";
import posts from "../data/Posts";

export default function LatestPost() {
  const navigate = useNavigate();

  const handleViewAll = () => {
    navigate("postDetail");
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Latest Posts</h2>
          <p className="text-sm text-gray-500 mt-1">
            Check out our most recent articles
          </p>
        </div>

        <button
          onClick={handleViewAll}
          className="inline-flex items-center gap-1.5 text-sm font-medium border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors shrink-0"
        >
          View All
          <span>→</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.slice(0, 3).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
