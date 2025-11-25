import { Routes, Route } from "react-router-dom";
import TodayApod from "./components/TodayApod";
import DatePickerApod from "./components/DatePickerApod";
import RecentApods from "./components/RecentApods";
import ApodDetails from "./components/ApodDetails";
import Navbar from "./components/Navbar";
import StarsBackground from "./components/StarsBackground";

function App() {
  return (
    <div className="min-h-screen bg-[#0A192F] text-white font-sans">
      <Navbar />
      <StarsBackground />

      <div className="max-w-7xl mx-auto p-5">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <TodayApod />
                <hr className="my-10 border-cyan-500/20" />
                <DatePickerApod />
                <hr className="my-10 border-cyan-500/20" />
                <RecentApods />
              </>
            }
          />
          <Route path="/apod" element={<ApodDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
