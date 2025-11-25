import { useEffect, useState } from "react";
import axios from "axios";

export default function TodayApod() {
  const [apod, setApod] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/apod/today")
      .then((res) => setApod(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="text-center">
      {/* 🔭 Title without blinking */}
      <h2 className="text-3xl font-bold text-cyan-300 drop-shadow-[0_0_8px_#64FFDA] mb-6">
        🔭 Today’s Astronomy Picture
      </h2>

      {/* If loading */}
      {!apod ? (
        <p className="text-gray-300">Loading...</p>
      ) : (
        <div className="flex justify-center">
          <div className="bg-[#112240] p-5 rounded-xl shadow-lg shadow-black/50 border border-cyan-200/20 w-full max-w-5xl">
            {/* IMAGE OR VIDEO */}
            {apod.media_type === "image" ? (
              <img
                src={apod.hdurl || apod.url}
                alt={apod.title}
                className="rounded-lg w-full mb-4"
              />
            ) : (
              <iframe
                width="100%"
                height="450"
                src={
                  apod.url.includes("watch?v=")
                    ? apod.url.replace("watch?v=", "embed/") + "?autoplay=1&mute=1"
                    : apod.url
                }
                title={apod.title}
                className="rounded-lg border-0 mb-4"
                allow="autoplay"
              ></iframe>
            )}

            {/* DETAILS */}
            <h3 className="text-xl font-semibold text-cyan-200 mb-2">{apod.title}</h3>
            <p className="text-sm text-cyan-100 mb-4">{apod.date}</p>
            <p className="text-gray-300 leading-relaxed">{apod.explanation}</p>

            {apod.copyright && (
              <p className="text-sm mt-4 text-gray-400 italic">
                © {apod.copyright}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
