import { useBulkActions } from "../hooks/useBulkActions";
import { useState } from "react";

export default {
  title: "Hooks/useBulkActions",
};

export const Demo = () => {
  const tasks = ["T1", "T2", "T3", "T4"];
  const { selectedTasks, toggleSelect, clearSelection } = useBulkActions();

  return (
    <div>
      <h3>Bulk Selection Demo</h3>

      {tasks.map((id) => (
        <div key={id}>
          <label>
            <input
              type="checkbox"
              checked={selectedTasks.includes(id)}
              onChange={() => toggleSelect(id)}
            />
            Task {id}
          </label>
        </div>
      ))}

      <p>
        <strong>Selected:</strong> {selectedTasks.join(", ") || "None"}
      </p>

      {selectedTasks.length > 0 && (
        <button onClick={clearSelection}>Clear Selection</button>
      )}
    </div>
  );
};
