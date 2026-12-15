'use client'

import { useUIStore } from "@/store"
import Link from "next/link"
import clsx from 'clsx'
import { IoCloseCircleOutline, IoLogInOutline, IoLogOutOutline, IoPeopleOutline, IoPersonOutline, IoSearchOutline, IoShirtOutline, IoTicketOutline } from "react-icons/io5"

export const SideBard = () => {
    
    const isSideMenuOpen = useUIStore(state => state.isSideMenuOpen);
    const closeMenu = useUIStore(state => state.closeSideMenu);
    
    return (
        <div>
            {isSideMenuOpen && (
                <div
                    className="fixed top-0 left-0 w-screen h-screen z-10 bg-black opacity-25" />
            )}

            {isSideMenuOpen && (
                <div
                    onClick={closeMenu}
                    className="fade-in fixed top-0 left-0 w-screen h-screen z-10 backdrop-blur-sm" />
            )}


            <nav className={
                clsx(
                    "fixed p-5 right-0 top-0 w-[500px] h-screen bg-white z-20 shadow-2xl transform transition-all duration-250",
                    {
                        "translate-x-full": !isSideMenuOpen
                    }
                )
            }>
                <IoCloseCircleOutline
                    size={50}
                    className="absolute top-5 right-5 cursor-pointer"
                    onClick={() => closeMenu()} />

                <div className="relative mt-14">
                    <IoSearchOutline size={20} className="absolute top-2 left-2" />
                    <input
                        type="text"
                        placeholder="Buscar"
                        className="w-full bg-gray-50 rounded pl-10 py-1 pr-10 border-b-2 text-xl border-gray-200 focus:outline-none focus:border-blue-500" />
                </div>

                <Link
                    href={"/perfil"}
                    className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all">
                    <IoPersonOutline size={25} />
                    <span className="ml-3 text-xl">Perfil</span>
                </Link>

                <Link
                    href={"/orders"}
                    className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all">
                    <IoTicketOutline size={25} />
                    <span className="ml-3 text-xl">Ordenes</span>
                </Link>

                <Link
                    href={"/register"}
                    className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all">
                    <IoLogInOutline size={25} />
                    <span className="ml-3 text-xl">Ingresar</span>
                </Link>

                <Link
                    href={"/exit"}
                    className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all">
                    <IoLogOutOutline size={25} />
                    <span className="ml-3 text-xl">Salir</span>
                </Link>

                <div className="w-full h-px bg-gray-200 my-10" />

                <Link
                    href={"/products"}
                    className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all">
                    <IoShirtOutline size={25} />
                    <span className="ml-3 text-xl">Products</span>
                </Link>

                <Link
                    href={"/orders"}
                    className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all">
                    <IoTicketOutline size={25} />
                    <span className="ml-3 text-xl">Ordenes</span>
                </Link>

                <Link
                    href={"/orders"}
                    className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all">
                    <IoPeopleOutline size={25} />
                    <span className="ml-3 text-xl">Usuarios</span>
                </Link>
            </nav>
        </div>
    )
}