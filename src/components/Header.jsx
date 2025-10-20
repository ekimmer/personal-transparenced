import { useState, useEffect } from 'react'
import { Search } from "lucide-react"
import { useUser } from "../contexts/UserContext"

export const Header = ({ title, issues }) => {
    const { user } = useUser();
    const [initials, setInitials] = useState("NA");

    useEffect(() => {
        const display_name = user?.user_metadata?.display_name;
        try {
            const split = display_name.split(" ")
            if(split.length > 1) {
                setInitials(split[0][0] + split[1][0])
            } else {
                setInitials(split[0][0])
            }
        } catch (error) {
            console.log(error)
        }
    }, [user])

    return (
        <header className="bg-white border-b border-gray-300 px-6 h-16 flex items-center justify-between shadow-sm select-none">
            <h1 className="text-lg font-semibold text-gray-800 tracking-tight">
            {title}
            </h1>

            {/* Right side actions */}
            <div className="flex items-center gap-6">
            {/* Colored issue circles */}
            <div className="flex items-center gap-3 select-none">
                <div
                className="w-8 h-8 flex items-center justify-center rounded-full 
                            bg-red-500 text-white text-sm font-semibold 
                            transition-transform duration-200 ease-out hover:scale-125"
                >
                {issues.red}
                </div>

                <div
                className="w-8 h-8 flex items-center justify-center rounded-full 
                            bg-blue-500 text-white text-sm font-semibold 
                            transition-transform duration-200 ease-out hover:scale-125"
                >
                {issues.blue}
                </div>

                <div
                className="w-8 h-8 flex items-center justify-center rounded-full 
                            bg-green-500 text-white text-sm font-semibold 
                            transition-transform duration-200 ease-out hover:scale-125"
                >
                {issues.green}
                </div>
            </div>

            {/* Search */}
            <div className="relative hidden md:block">
                <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                <input
                type="text"
                placeholder="Search..."
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            {/* User avatar */}
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center font-medium text-sm text-gray-700 select-none">
                {initials}
            </div>
            </div>
        </header>
    )
}