# Project Management App

A modern, feature-rich project management application built with React and Redux Toolkit. This app provides an intuitive Kanban-style interface for managing projects, boards, and tasks with drag-and-drop functionality.

## 🚀 Features

### Core Functionality
- **Project Management**: Create, edit, and delete projects with descriptions
- **Kanban Boards**: Visual board-based task organization
- **Task Management**: Full CRUD operations for tasks with detailed information
- **Drag & Drop**: Intuitive task movement between boards with multi-select support
- **User Authentication**: Simple login system with role-based access
- **User Settings**: Customizable user preferences

### Advanced Features
- **Bulk Actions**: Select and move multiple tasks simultaneously
- **Undo/Redo**: Undo recent actions with history tracking (up to 50 actions)
- **Task Filtering**: Filter tasks by priority, assignee, and search terms
- **Task Sorting**: Sort tasks by due date or priority
- **Task Status Tracking**: Mark tasks as completed
- **Notifications**: Toast-style success notifications for user actions
- **State Persistence**: Application state persists across browser sessions
- **Protected Routes**: Route protection for authenticated users only

### Task Attributes
- Title and description
- Priority levels (High, Medium, Low)
- Due dates
- Assignee assignment
- Status tracking (Pending/Completed)
- Board assignment

## 🛠️ Tech Stack

### Frontend Framework
- **React 19.2.0**: UI library
- **React Router DOM 7.9.6**: Client-side routing
- **Redux Toolkit 2.11.0**: State management
- **Redux Persist 6.0.0**: State persistence

### Drag & Drop
- **react-dnd 16.0.1**: Drag and drop functionality
- **react-dnd-html5-backend 16.0.1**: HTML5 backend for drag operations

### Development Tools
- **Storybook 10.1.2**: Component development and documentation
- **React Scripts 5.0.1**: Build tooling
- **Testing Library**: Comprehensive testing suite
  - @testing-library/react 16.3.0
  - @testing-library/jest-dom 6.9.1
  - @testing-library/user-event 13.5.0

### Utilities
- **uuid 13.0.0**: Unique ID generation
- **nanoid**: Alternative ID generation (via Redux Toolkit)

## 📁 Project Structure

```
project-management-app/
├── public/                          # Static files
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/                  # React components
│   │   ├── Board.js                 # Kanban board column component
│   │   ├── Board.stories.jsx       # Storybook stories
│   │   ├── ProjectCard.js           # Project card display
│   │   ├── Sidebar.js               # Navigation sidebar
│   │   ├── TaskCard.js              # Individual task card
│   │   ├── TaskCard.stories.jsx    # Task card stories
│   │   └── TaskModal.js             # Task create/edit modal
│   ├── hooks/                       # Custom React hooks
│   │   ├── useAuth.js               # Authentication logic
│   │   ├── useBoards.js             # Board management
│   │   ├── useBulkActions.js        # Multi-task selection
│   │   ├── useDragAndDrop.js        # Drag & drop functionality
│   │   ├── useFilterAndSort.js      # Task filtering and sorting
│   │   ├── useModal.js              # Modal state management
│   │   ├── useNotifications.js      # Toast notifications
│   │   ├── usePersistedState.js     # Local storage state
│   │   ├── useProjects.js           # Project management
│   │   ├── useTasks.js              # Task management
│   │   ├── useUndo.js               # Undo/redo functionality
│   │   └── useUsers.js              # User management
│   ├── pages/                       # Page components
│   │   ├── BoardView.js             # Project board view
│   │   ├── Dashboard.js             # Project dashboard
│   │   ├── Login.js                 # Login page
│   │   └── UserSettings.js          # User settings page
│   ├── redux/                       # Redux state management
│   │   ├── store.js                 # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.js         # Authentication state
│   │       ├── boardsSlice.js       # Boards state
│   │       ├── projectsSlice.js     # Projects state
│   │       ├── tasksSlice.js        # Tasks state
│   │       └── usersSlice.js        # Users state
│   ├── stories/                     # Storybook stories and assets
│   ├── styles/                      # CSS stylesheets
│   │   ├── board.css                # Board and task styles
│   │   ├── dashboard.css            # Dashboard styles
│   │   ├── global.css               # Global styles
│   │   └── modal.css                # Modal styles
│   ├── App.js                       # Main App component
│   ├── App.test.js                  # App tests
│   ├── index.js                     # Application entry point
│   ├── ProtectedRoute.js            # Route protection HOC
│   ├── routes.js                    # Application routes
│   └── setupTests.js                # Test configuration
├── package.json                     # Dependencies and scripts
└── README.md                        # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/TirthChhatrala/Project-Management-App.git
   cd project-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner in interactive watch mode
- `npm run build` - Builds the app for production to the `build` folder
- `npm run eject` - Ejects from Create React App (one-way operation)
- `npm run storybook` - Starts Storybook on port 6006
- `npm run build-storybook` - Builds Storybook for production

## 📖 Usage Guide

### Getting Started

1. **Login**: Enter your name and email on the login page
   
   **Test Credentials:**
   
   *Admin Access:*
   - Username: `Admin User`
   - E-Mail: `admin@gmail.com`
   
   *User Access:*
   - Username: `Normal User`
   - E-Mail: `user@example.com`

2. **Dashboard**: View all your projects in a grid layout
3. **Create Project**: Click "+ New Project" to create a new project
4. **Open Project**: Click on any project card to view its boards

### Managing Tasks

1. **Add Board**: Click "+ Board" to create a new column
2. **Add Task**: Click "+ Task" on any board to create a task
3. **Edit Task**: Click on a task card to edit its details
4. **Move Task**: Drag and drop tasks between boards
5. **Bulk Move**: Select multiple tasks (checkbox) and drag together
6. **Mark Complete**: Click "Done" button on a task
7. **Undo**: Use the Undo button to revert recent changes

### Filtering and Sorting

- **Search**: Filter tasks by title or description
- **Priority Filter**: Show only High, Medium, or Low priority tasks
- **Assignee Filter**: Filter tasks by assigned user
- **Sort Options**: Sort by due date or priority

## 🎨 Component Architecture

### Custom Hooks

The application uses a comprehensive set of custom hooks for clean separation of concerns:

- **useAuth**: Manages authentication state and login/logout
- **useProjects**: CRUD operations for projects
- **useBoards**: Board management within projects
- **useTasks**: Task CRUD operations and state
- **useUsers**: User data management
- **useDragAndDrop**: Drag and drop logic for tasks
- **useBulkActions**: Multi-task selection and actions
- **useUndo**: Undo/redo functionality with history
- **useFilterAndSort**: Task filtering and sorting logic
- **useModal**: Generic modal state management
- **useNotifications**: Toast notification system
- **usePersistedState**: LocalStorage-backed state

### Redux State Structure

```javascript
{
  auth: {
    isAuthenticated: boolean,
    user: { name, email },
    role: "User" | "Admin"
  },
  projects: {
    projects: Array<Project>,
    selectedProjectId: string
  },
  boards: {
    boards: Array<Board>
  },
  tasks: {
    tasks: Array<Task>
  },
  users: {
    users: Array<User>
  }
}
```

## 🎯 Key Features Implementation

### Drag & Drop System
- Built with `react-dnd` library
- Supports single task dragging
- Multi-select drag for bulk operations
- Visual feedback during drag operations
- Automatic board updates on drop

### Undo/Redo System
- Records up to 50 reversible actions
- Stores undo callbacks in ref-based history
- Supports task edits, moves, and deletions
- Provides visual indication when undo is available

### State Persistence
- Uses Redux Persist with localStorage
- Persists all slices: auth, projects, boards, tasks, users
- Automatic rehydration on app load
- Maintains state across browser sessions

### Protected Routes
- Route-level authentication guards
- Automatic redirect to login for unauthenticated users
- Role-based access control (Admin/User)
- Seamless navigation after authentication

## 🧪 Testing

The project includes testing setup with:
- React Testing Library
- Jest DOM matchers
- User event testing utilities

Run tests with:
```bash
npm test
```

## 📚 Storybook

Component development and documentation with Storybook:

```bash
npm run storybook
```

Available stories:
- Board component variations
- TaskCard component states
- Button components
- Header components
- Custom hooks demonstrations (useBulkActions, useUndo)

## 🎨 Styling

- Custom CSS modules for component-specific styles
- Global styles for consistent theming
- Responsive design patterns
- CSS classes for states: dragging, selected, hover, etc.
- Badge system for priorities and status

## 🔒 Security Considerations

- Client-side authentication (for demo purposes)
- Protected routes prevent unauthorized access
- Role-based feature access (Admin vs User)

**Note**: This is a frontend-only application. For production use, implement proper backend authentication and authorization.

## 🚧 Future Enhancements

Potential features for future development:
- Backend API integration
- Real-time collaboration with WebSockets
- File attachments for tasks
- Comments and activity feeds
- Email notifications
- Advanced reporting and analytics
- Custom board templates
- Task dependencies and relationships
- Time tracking
- Calendar view
- Mobile responsive design improvements

## 📝 License

This project is for educational and demonstration purposes.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ using React and Redux**
