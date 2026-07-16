import { useState } from "react";
import PostCard from "../../components/PostCard";
import posts from "../../data/Posts";

const categories = ["All", "Technology", "Productivity", "Design"];

export default function PostDetail() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Hero qism */}
      <section className="bg-gradient-to-b from-indigo-50 to-white px-6 py-16 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
          Explore Our Posts
        </h1>
        <p className="text-gray-500 mb-8">
          Discover amazing content from talented writers across various topics
        </p>

        <div className="max-w-md mx-auto relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search posts..."
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </section>

      {/* Kategoriya filterlari */}
      <div className="flex justify-center py-6">
        <div className="inline-flex bg-gray-100 rounded-lg p-1 gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeCategory === cat
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Postlar grid */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-10">
            Hech qanday post topilmadi.
          </p>
        )}
      </div>
    </div>
  );
}
