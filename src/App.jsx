import Header from "./components/header"
import Main from "./components/main"

function App() {
  return(
    <div  className="bg-zinc-200 dark:bg-gray-900 dark:text-white min-h-screen">
      <header>
        <Header />
      </header>
      <main>
        <Main />
      </main>
    </div>
  )
}

export default App