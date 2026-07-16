import { useParams, useNavigate } from "react-router-dom";
import posts from "../data/Posts";
import PostCard from "./PostCard";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Post topilmadi
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Siz qidirayotgan post mavjud emas yoki o'chirilgan.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          ← Orqaga qaytish
        </button>
      </div>
    );
  }

  return (
    <section>
      <div className="max-w-3xl mx-auto px-6 py-10">
        <button
          onClick={() => navigate(-1)}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800 mb-6"
        >
          ← Orqaga qaytish
        </button>

        <div className="rounded-xl overflow-hidden border border-gray-200 mb-6">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-72 object-cover"
          />
        </div>

        <span className="inline-block text-xs font-medium text-white bg-indigo-600 px-2 py-1 rounded-md mb-3">
          {post.category}
        </span>

        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
          <span>📅</span>
          <span>{post.date}</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h1>

        <p className="text-gray-600 leading-relaxed">{post.description}</p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-5">Related Posts</h2>

        <div className="grid grid-cols-1 mt-7 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
