import Button from "../components/Button";
import { useNotes } from "../contexts/NotesContext";

function CreateEditBtns() {
  const { create, edit, cancelHandler, createHandler, editHandler } =
    useNotes();
  return (
    <div className="flex gap-3">
      <Button onClick={cancelHandler} variant="secondary">Cancel</Button>
      {create && <Button onClick={createHandler} variant="primary">Create Note</Button>}
      {edit !== null && <Button onClick={editHandler} variant="primary">Save Note</Button>}
    </div>
  );
}

export default CreateEditBtns;
