import { LuPlusCircle } from "react-icons/lu";
import { useNotes } from "../contexts/NotesContext";
import { usePlayer } from "../contexts/PlayerContext";
import Button from "../components/Button";

function AddNewNoteBtn() {
  const { create, edit, setCreate } = useNotes();
  const { player } = usePlayer();

  return (
    <Button
      onClick={() => {
        setCreate(true);
        player.pauseVideo();
      }}
      disabled={create || edit}
      variant="primary"
    >
      <LuPlusCircle className="text-lg" />
      <span className="text-sm font-semibold">
        Add New Note
      </span>
    </Button>
  );
}

export default AddNewNoteBtn;
