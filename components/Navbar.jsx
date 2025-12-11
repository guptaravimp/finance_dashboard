"use client";


import React, { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { Sun, Moon } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { setTheme, toggletheme } from '@/store/slice/themeSlice';
import { useTheme } from 'next-themes';
import AddWidgetModal from './AddWidgetModal';
import { IoIosAddCircle } from "react-icons/io";

function Navbar() {
    const [openModal, setOpenModal] = useState(false);
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.theme.mode);
    const { setTheme: setNextTheme } = useTheme()
    useEffect(() => {
        setNextTheme(mode);
    }, [mode, setNextTheme]);
    return (
        <div className='relative'>
            <div className=' border-b border-gray-200 dark:border-gray-800 shadow-sm sticky top-0 z-50'>
                <div className='max-w-[1800px] mx-auto flex justify-between items-center px-6 py-4'>
                    <div className='flex flex-col'>
                        <h1 className='text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent'>
                            Finance Dashboard
                        </h1>
                        <p className='text-sm text-gray-500 dark:text-gray-400 mt-0.5'>Customizable Stock Market Dashboard</p>
                    </div>
                    <div className='flex items-center gap-3'>
                        <button 
                            onClick={() => dispatch(toggletheme())} 
                            className='p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 hover:shadow-md active:scale-95'
                            aria-label="Toggle theme"
                        >
                            {mode == 'light' ? (
                                <Moon size={20} className='text-gray-700 dark:text-gray-300' />
                            ) : (
                                <Sun size={20} className='text-gray-700 dark:text-gray-300' />
                            )}
                        </button>
                        <button 
                            onClick={() => setOpenModal(!openModal)} 
                            className='flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 text-white font-semibold shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-600 dark:hover:to-indigo-600 transition-all duration-200 active:scale-95 cursor-pointer'
                        >
                            <IoIosAddCircle size={22} />
                            <span>Add Widget</span>
                        </button>
                    </div>
                </div>
            </div>
            {
                openModal && (
                    <AddWidgetModal openModal={openModal} setOpenModal={setOpenModal}/>
                )
            }
        </div>
    )
}

export default Navbar
