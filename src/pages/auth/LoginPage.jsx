import { useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function LoginPage() {
  const navigate = useNavigate();

  let emailRef = useRef();
  let passwordRef = useRef();

  async function handleSubmit(e) {
    e.preventDefault();

    let formData = {
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    try {
      let res = await fetch(
        "https://tevoj98108.pythonanywhere.com/auth/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      if (!res.ok) {
        throw new Error("yuborishda muammo");
      }

      let dataa = await res.json();
      localStorage.setItem("access", dataa.data.access);
      navigate("/admin");
      console.log(dataa);
    } catch (error) {
      toast.error("loginda muammo");
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center px-8 sm:px-16 py-12">
        <div className="max-w-sm w-full mx-auto">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold mb-8">
            <span>✎</span>
            <span>Blogify</span>
          </div>

          <button
            onClick={() => navigate("/")}
            className="text-sm text-gray-500 hover:text-gray-700 mb-6"
          >
            ← Back to Home
          </button>

          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Welcome Back
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Enter your credentials to access your account
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                ref={emailRef}
                placeholder="name@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                ref={passwordRef}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link className="text-indigo-600 font-medium hover:text-indigo-800">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex items-center justify-center bg-linear-to-br from-indigo-50 to-purple-50 p-12">
        <div className="max-w-md w-full text-center">
          <div className="rounded-2xl overflow-hidden aspect-square mb-6">
            <img
              src="./login.svg"
              alt="Start your journey"
              className="w-full h-full object-cover"
            />
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Start Your Journey
          </h2>
          <p className="text-sm text-gray-500">
            Join thousands of creators sharing their stories on Blogify
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
