import Place from "./place"
import Search from "./search"
import Settings from "./settings"

function Header() {
    return(
        <div className="flex min-w-full justify-evenly p-2 dark:bg-gray-800 dark:text-white">
            <Place />
            <Search />
            <Settings />
        </div>
    )
}

export default Header