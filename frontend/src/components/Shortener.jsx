import React, { useState } from "react";

const Shortener = () => {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/url/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl: longUrl }),
      });

      const data = await res.json();

      if (data.error) {
        alert(data.error);
      } else {
        setShortUrl(data.shortUrl);
        setCopied(false);
      }
    } catch (err) {
      console.error("Request failed:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-950 flex items-center justify-center">
      {/* Card */}
      <div className="w-full max-w-lg mx-auto p-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl text-center">
        {/* Title */}
        <h1 className="text-indigo-300 text-4xl sm:text-5xl font-extrabold mb-8 font-serif drop-shadow-lg tracking-wide flex items-center justify-center gap-3">
          <span role="img" aria-label="link">
            🔗
          </span>
          URL Shortener
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-left">
            <label
              htmlFor="url"
              className="block mb-2 text-sm font-medium text-gray-300"
            >
              Enter Long URL
            </label>
            <input
              type="url"
              id="url"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              className="w-full p-4 rounded-lg bg-black/40 text-gray-100 border border-gray-700 focus:border-red-500 focus:ring-2 focus:ring-red-500 outline-none transition"
              placeholder="https://example.com/some/long/path"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 text-lg font-semibold text-white bg-inidgo-500 rounded-full shadow-lg hover:bg-indigo-500 active:scale-95 transition transform duration-200 ease-in-out"
          >
            Shorten URL
          </button>
        </form>

        {/* Result */}
        {shortUrl && (
          <div className="mt-8 space-y-3">
            <p className="text-gray-300 text-lg">Your Short URL:</p>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-medium text-blue-400 hover:underline break-all"
            >
              {shortUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shortener;
