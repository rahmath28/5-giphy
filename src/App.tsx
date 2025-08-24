import Home from "./pages/Home"

const App = () => {
  return (
    <div className="flex flex-col max-w-2xl mx-auto mt-20 rounded p-6 border shadow-sm space-y-4">
      <h1 className="text-2xl font-bold text-gray-400 text-center">Giffy Generator</h1>
      <Home/>
    </div>
  )
}

export default App