export type Language = "en"

export const translations = {
  en: {
    // Header
    title: "TaskForge",
    subtitle: "Manage your tasks efficiently",
    newTask: "New Task",

    // Search and filters
    searchTasks: "Search tasks...",
    allPriority: "All Priority",

    // Task statuses
    todo: "To Do",
    inProgress: "In Progress",
    done: "Done",

    // Priority levels
    high: "High",
    medium: "Medium",
    low: "Low",

    // Task form
    createTask: "Create New Task",
    editTask: "Edit Task",
    description: "Description",
    status: "Status",
    priority: "Priority",
    dueDate: "Due Date",
    labels: "Labels",
    addLabel: "Add a label",
    cancel: "Cancel",
    createTaskBtn: "Create Task",
    updateTask: "Update Task",

    // Task actions
    edit: "Edit",
    delete: "Delete",
    openMenu: "Open menu",

    // Placeholders
    enterTaskTitle: "Enter task title",
    enterTaskDescription: "Enter task description",
    noTasksYet: "No tasks yet",

    // Languages
    language: "Language",
    english: "English",

    // Theme
    toggleTheme: "Toggle theme",
  },
}

export function getTranslation(key: string, language: Language): string {
  const keys = key.split(".")
  let value: any = translations[language]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}
