import { useNotes } from "../contexts/NotesContext";
import { usePlayer } from "../contexts/PlayerContext";
import { formatTime } from "../helpers/formattedDate";

function Timestamp({ note }) {
  const { player } = usePlayer();
  const { time } = useNotes();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500">🕒</span>
      <span
        className="text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent cursor-pointer hover:from-purple-600 hover:to-pink-600 transition-all duration-200 px-2 py-1 rounded-lg hover:bg-purple-50"
        onClick={() => player.seekTo(note?.timestamp)}
      >
        {formatTime(!note?.id ? time : note.timestamp)}
      </span>
    </div>
  );
}

export default Timestamp;
