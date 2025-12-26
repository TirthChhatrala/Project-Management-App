import { useState } from "react";
import Board from "./Board";
import TaskModal from "./TaskModal";
import { nanoid } from "@reduxjs/toolkit";

export default {
  title: "Components/Board",
  component: Board,
};

const Template = (args) => {
  const [tasks, setTasks] = useState(args.tasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [payload, setPayload] = useState(null);
  const [selectedTasks, setSelectedTasks] = useState([]); 

  const openModal = (data) => {
    setPayload(data);
    setModalOpen(true);
  };

  // Create / Update Task
  const handleSave = (taskData) => {
    if (payload.mode === "create") {
      setTasks((prev) => [
        ...prev,
        {
          id: nanoid(),
          boardId: payload.boardId,
          status: "Pending",
          ...taskData,
        },
      ]);
    } else {
      setTasks((prev) =>
        prev.map((t) => (t.id === payload.id ? { ...t, ...taskData } : t))
      );
    }
    setModalOpen(false);
  };

  // Delete single task
  const handleDelete = () => {
    setTasks((prev) => prev.filter((t) => t.id !== payload.id));
    setSelectedTasks((prev) => prev.filter((id) => id !== payload.id));
    setModalOpen(false);
  };

  //  DELETE MULTIPLE SELECTED TASK
  const handleDeleteSelected = () => {
    setTasks((prev) => prev.filter((t) => !selectedTasks.includes(t.id)));
    setSelectedTasks([]); // reset
  };

  // Mark task completed
  const handleDone = (taskId) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status: "Completed" } : t
      )
    );
  };

  // Select / Unselect task for bulk delete
  const toggleSelect = (taskId) => {
    setSelectedTasks((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    );
  };

  return (
    <>
      {/* ⭐ Show Delete button only when tasks are selected */}
      {selectedTasks.length > 0 && (
        <button
          style={{
            marginBottom: 10,
            padding: "6px 12px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
          onClick={handleDeleteSelected}
        >
          🗑 Delete Selected ({selectedTasks.length})
        </button>
      )}

      <Board
        {...args}
        tasks={tasks}
        selectedTasks={selectedTasks}
        toggleSelect={toggleSelect}
        onAddTask={(boardId) => openModal({ boardId, mode: "create" })}
        onTaskClick={(task) => openModal({ ...task, mode: "edit" })}
        onTaskDone={handleDone}
        onDropTask={() => {}}
      />

      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        onDelete={handleDelete}
        initialTask={payload?.mode === "edit" ? payload : null}
        users={args.users}
      />
    </>
  );
};

export const ExampleBoard = Template.bind({});
ExampleBoard.args = {
  board: { id: "b1", title: "To Do" },
  tasks: [
    {
      id: "t1",
      title: "Research UI",
      description: "Study design patterns",
      priority: "Medium",
      status: "Pending",
      assigneeId: "u1",
      boardId: "b1",
    },
  ],
  users: [{ id: "u1", name: "John Doe" }],
  selectedTasks: [], 
};
