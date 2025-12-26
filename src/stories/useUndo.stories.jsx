import { useState } from "react";
import { useUndo } from "../hooks/useUndo";

export default {
  title: "Hooks/useUndo",
};

export const Demo = () => {
  const { record, undo, canUndo } = useUndo();
  const [value, setValue] = useState("Hello");

  const changeValue = () => {
    record(() => setValue(value)); // save previous
    setValue("Updated!");
  };

  return (
    <div>
      <p>Value: <strong>{value}</strong></p>
      <button onClick={changeValue}>Change</button>
      <button onClick={undo} disabled={!canUndo}>Undo</button>
    </div>
  );
};
