import { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { usePlayer } from "../contexts/PlayerContext";
import { validVideoId } from "../helpers/validateYTVidId";
import toast from "react-hot-toast";

function Header() {
  const [input, setInput] = useState("");
  const { setVidId } = usePlayer();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!(await validVideoId(input)))
      return toast.error("Enter a valid YouTube Video ID!!");
    setVidId(input);
  };

  return (
    <header className="flex justify-center pt-6 pb-4 px-6">
      <div className="bg-white text-black backdrop-blur-xl rounded-full border border-blue-300/30 shadow-2xl px-6 py-3 max-w-6xl w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl md:text-2xl font-bold text-blue-500 drop-shadow-lg">
              YouTube Notes
            </h1>
          </div>
          
          <form
            className="flex items-center gap-2 bg-black/10 backdrop-blur-sm rounded-full px-4 py-2 min-w-[280px] border border-white/20 focus-within:border-white/40 focus-within:bg-black/15 transition-all duration-300"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              className="flex-1 bg-transparent outline-none placeholder-black/70 text-black"
              placeholder="Enter YouTube Video ID..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="text-black/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-all duration-200">
              <IoIosSearch className="text-xl" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export default Header;
