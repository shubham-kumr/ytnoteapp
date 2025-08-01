import Button from "../components/Button";
import { useNotes } from "../contexts/NotesContext";

function DeleteEditBtns({ id, content }) {
  const { create, deleteHandler, setEdit, setInputText } = useNotes();
  return (
    <div className="flex gap-3">
      <Button onClick={() => deleteHandler(id)} variant="danger">Delete Note</Button>
      <Button
        onClick={() => {
          setEdit(id);
          setInputText(content);
        }}
        disabled={create}
        variant="secondary"
      >
        Edit Note
      </Button>
    </div>
  );
}

export default DeleteEditBtns;
