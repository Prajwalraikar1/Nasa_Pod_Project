export default function StarsBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <div className="w-full h-full bg-[radial-gradient(circle_at_bottom,_#0A192F,_#000)] overflow-hidden">
        {/* ⭐ Floating Stars */}
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] bg-white rounded-full animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}
