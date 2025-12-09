import Weather from "./components/current-weather"

function App() {
  return(
    <div  className="p-10 text-center bg-zinc-200 dark:bg-gray-900 dark:text-white min-h-screen">
      <main>
        <Weather />
      </main>
    </div>
  )
}

export default App