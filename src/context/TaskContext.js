import { createContext, useState } from "react";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const acceptTask = (index) => {
    setTasks((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        status: "In Progress",
        acceptedBy: "me",
      };
      return updated;
    });
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, acceptTask }}>
      {children}
    </TaskContext.Provider>
  );
};