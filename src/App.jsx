import Signup from './components/SignUp';
import Login from './components/Login';
import './App.css'

function App() {

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <Signup />
        <Login />
      </div>
    </div>
  )
}

export default App
