import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import VanillaTilt from "vanilla-tilt";

export default function RecentApods() {
  const [apods, setApods] = useState([]);
  const cardsRef = useRef([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/apod/recent?days=50")  // 🔥 updated here
      .then((res) => setApods(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      if (card) {
        VanillaTilt.init(card, {
          max: 12,
          speed: 400,
          glare: true,
          "max-glare": 0.4,
        });
      }
    });
  }, [apods]);

  return (
    <div id="recent-gallery" style={{ padding: "20px" }}>
      <h2 className="text-center text-xl font-bold text-cyan-200 drop-shadow-[0_0_4px_#64FFDA]">
        Recent APOD Gallery
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {apods.map((apod, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="tilt-glow w-[250px] text-center border border-cyan-300/20 bg-[#112240] p-3 rounded-xl shadow-lg shadow-black/40 
            hover:shadow-[0_0_20px_#64FFDA] hover:border-cyan-300 duration-300 cursor-pointer relative overflow-hidden"
          >
            <h4 className="text-white text-sm h-[40px] font-semibold">
              {apod.title}
            </h4>

            {apod.media_type === "image" ? (
              <Link to={`/apod?date=${apod.date}`}>
                <img
                  src={apod.url}
                  alt={apod.title}
                  className="w-full h-[150px] object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                />
              </Link>
            ) : (
              <Link to={`/apod?date=${apod.date}`}>
                <p className="cursor-pointer text-[#64FFDA] underline hover:text-white hover:drop-shadow-[0_0_10px_#64FFDA] transition-all">
                  📹 Video Content
                </p>
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
