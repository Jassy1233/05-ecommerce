'use client'

import { titleFont } from "@/config/font"
import { useUIStore } from "@/store"
import Link from "next/link"
import { IoSearchOutline, IoCartOutline } from 'react-icons/io5'

export const TopMenu = () => {

    const openMenu = useUIStore(state => state.openSideMenu)

    return(
        <nav className="flex pc-5 justify-between items-center w-full">
            <div>
                <Link
                    href="/">
                        <span className={`${titleFont.className} antialiased font-bold`}>Teslo</span>
                        <span> | Shop</span>
                </Link>
            </div>

            <div className="hidden sm:block">
                <Link
                    className="m-2 p-2 rounded-md transition-all hover:bg-gray-100"
                    href="/category/men">Hombres
                </Link>
                <Link
                    className="m-2 p-2 rounded-md transition-all hover:bg-gray-100"
                    href="/category/women">Mujeres
                </Link>
                <Link
                    className="m-2 p-2 rounded-md transition-all hover:bg-gray-100"
                    href="/category/kids">Niños
                </Link>
                
            </div>
            <div className="flex items-center">
                <Link
                    href="/search" className="mx-2">
                        <IoSearchOutline  className="w-5 h-5"/>
                </Link>
                <Link
                    className="mx-2"
                    href="/cart">
                        <div className="relative">
                            <span className="absolute text-xs px-1 rounded-full px-1 font-bold -top-2 -right-2 bg-blue-700 text-white">3</span>
                            <IoCartOutline />
                        </div>
                </Link>
                <button
                    onClick={openMenu} 
                    className="m-2 p-2 rounded-md transition-all hover:bg-gray-100">
                    Menú
                </button>
            </div>
        </nav>
    )
}