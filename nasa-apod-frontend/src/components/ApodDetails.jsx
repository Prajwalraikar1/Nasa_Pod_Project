import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

export default function ApodDetails() {
  const [searchParams] = useSearchParams();
  const [apod, setApod] = useState(null);
  const date = searchParams.get("date");

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/apod/date?date=${date}`)
      .then((res) => setApod(res.data))
      .catch((err) => console.log(err));
  }, [date]);

  if (!apod)
    return (
      <h2 className="text-center text-cyan-300 animate-pulse mt-10">
        Loading APOD...
      </h2>
    );

  return (
    <div className="max-w-5xl mx-auto p-6 bg-[#112240] border border-cyan-400/40 rounded-2xl shadow-[0_0_25px_#64FFDA] mt-10 text-center">

      <h1 className="text-3xl font-bold text-cyan-300 drop-shadow-[0_0_7px_#64FFDA] mb-4">
        {apod.title}
      </h1>

      <p className="text-gray-300 mb-4">
        <strong>Date:</strong> {apod.date}
      </p>

      {apod.media_type === "image" ? (
        <img
          src={apod.hdurl || apod.url}
          alt={apod.title}
          className="rounded-xl w-full"
        />
      ) : (
        <iframe
          src={
            apod.url.includes("watch?v=")
              ? apod.url.replace("watch?v=", "embed/") + "?autoplay=1&mute=1"
              : apod.url
          }
          className="rounded-xl w-full h-[500px]"
          allow="autoplay"
        ></iframe>
      )}

      <p className="text-gray-300 mt-4">{apod.explanation}</p>

      {apod.copyright && (
        <p className="text-gray-400 mt-2 italic">© {apod.copyright}</p>
      )}
    </div>
  );
}
