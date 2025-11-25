import { useState } from "react";
import axios from "axios";

export default function DatePickerApod() {
  const [date, setDate] = useState("");
  const [apod, setApod] = useState(null);

  const fetchApod = () => {
    if (!date) return;
    axios
      .get(`http://localhost:8080/api/apod/date?date=${date}`)
      .then((res) => setApod(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div id="datepicker" className="text-center">
      <h2 className="text-3xl font-bold text-cyan-300 drop-shadow-[0_0_7px_#64FFDA] mb-6">
        📅 Explore APOD by Date
      </h2>

      <div className="flex justify-center gap-4 mb-6">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-[#112240] border border-cyan-400 text-white p-2 rounded-lg shadow-inner focus:border-white"
        />

        <button
          onClick={fetchApod}
          className="px-6 py-2 bg-cyan-400 text-[#0A192F] font-bold rounded-lg shadow-[0_0_12px_#64FFDA] hover:bg-white transition-all duration-300"
        >
          Search
        </button>
      </div>

      {apod && (
        <div className="max-w-4xl mx-auto bg-[#112240] p-5 border border-cyan-400/40 rounded-2xl shadow-[0_0_20px_#64FFDA]">
          {apod.media_type === "image" ? (
            <img src={apod.url} alt={apod.title} className="rounded-xl w-full" />
          ) : (
            <iframe
              src={
                apod.url.includes("watch?v=")
                  ? apod.url.replace("watch?v=", "embed/") + "?autoplay=1&mute=1"
                  : apod.url
              }
              title={apod.title}
              className="rounded-xl w-full h-[450px]"
              allow="autoplay"
            ></iframe>
          )}

          <h3 className="mt-4 text-xl font-bold text-white">{apod.title}</h3>
          <p className="text-gray-300 mt-2">{apod.explanation}</p>
        </div>
      )}
    </div>
  );
}
