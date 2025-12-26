import TaskCard from "./TaskCard";

export default {
  title: "Components/TaskCard",
  component: TaskCard,
};

const Template = (args) => <TaskCard {...args} />;

export const Default = Template.bind({});
Default.args = {
  task: {
    id: "t1",
    title: "Design UI",
    description: "Create dashboard mockup",
    priority: "High",
    dueDate: "2025-12-20",
    status: "Pending",
  },
  assignee: { name: "John Doe" },
  selected: false,

  // ⭐ Required props to prevent Storybook crash
  onClick: () => alert("Task clicked"),
  onDone: () => alert("Done clicked"),
  onSelect: () => console.log("Selected"),
};

export const Completed = Template.bind({});
Completed.args = {
  ...Default.args,
  task: {
    ...Default.args.task,
    status: "Completed",
  },
};
