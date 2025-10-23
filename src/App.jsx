import './App.css'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">Todo Application</h1>
        <p className="app-subtitle">Manage your tasks with Redux</p>
        <AddTask />
        <ListTask />
      </div>
    </div>
  )
}

export default App
