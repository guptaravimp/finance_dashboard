import React from 'react'
import { useForm } from 'react-hook-form';
import useStore from '@/stores/Dashboardstore';
import { X, Sparkles } from 'lucide-react';

function addWidgetModal({ openModal, setOpenModal }) {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const default_key = process.env.NEXT_PUBLIC_DEFAULT_ALPHA_KEY;
    const addWidget = useStore((state) => state.addWidget)
    
    const onSubmit = (data) => {
        let finalApiUrl = "";

        if (data.apiUrl) {
            finalApiUrl = data.apiUrl;
        } else {
            const apiKeyToUse = data.apiKey || default_key;
            finalApiUrl = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${data.stockSymbol}&apikey=${apiKeyToUse}`;
        }
        addWidget({
            id: Date.now(),
            name: data.widgetName,
            apiProvider: data.apiProvider,
            symbol: data.stockSymbol,
            apiUrl:finalApiUrl,
            refreshInterval: data.refreshInterval,
            displayMode: data.displayMode,
        })
        console.log("Data is ", data)
        setOpenModal(false);
    }

    if (!openModal) return null;

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/80 backdrop-blur-sm' onClick={() => setOpenModal(false)}>
            <div 
                className='bg-white dark:bg-black rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-800'
                onClick={(e) => e.stopPropagation()}
            >
               
                <div className='sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 p-6 rounded-t-2xl flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        
                        <h2 className='text-2xl font-bold text-white'>Add New Widget</h2>
                    </div>
                    <button 
                        onClick={() => setOpenModal(false)}
                        className='p-2 hover:bg-white/20 rounded-lg transition-colors duration-200'
                        aria-label="Close modal"
                    >
                        <X className='text-white' size={24} />
                    </button>
                </div>

             
                <form onSubmit={handleSubmit(onSubmit)} className='p-6 space-y-6'>
                
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="widgetName" className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            Widget Name <span className='text-red-500'>*</span>
                        </label>
                        <input 
                            id="widgetName"
                            className='w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500'
                            placeholder='Enter widget name'
                            {...register("widgetName", { required: true })} 
                        />
                        {errors.widgetName && (
                            <p className='text-sm text-red-500'>Widget name is required</p>
                        )}
                    </div>

                  
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="apiProvider" className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            API Provider <span className='text-red-500'>*</span>
                        </label>
                        <select 
                            id="apiProvider"
                            className='w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-900 appearance-none cursor-pointer text-gray-900 dark:text-white'
                            {...register("apiProvider")}
                        >
                            <option value="alpha-vantage">Alpha Vantage API</option>
                        </select>
                    </div>

             
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="stockSymbol" className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            Stock Symbol <span className='text-red-500'>*</span>
                        </label>
                        <select 
                            id="stockSymbol"
                            className='w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-900 appearance-none cursor-pointer text-gray-900 dark:text-white'
                            {...register("stockSymbol")}
                        >
                            <option value="AAPL">AAPL </option>
                            
                        </select>
                    </div>

             
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="apiKey" className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            API Key <span className='text-gray-400 dark:text-gray-500 text-xs'>(optional)</span>
                        </label>
                        <input
                            id="apiKey"
                            className='w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500'
                            placeholder='Leave empty to use default key'
                            type='password'
                            {...register("apiKey")}
                        />
                        <p className='text-xs text-gray-500 dark:text-gray-400'>If left empty, the default API key will be used</p>
                    </div>

             
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="apiUrl" className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            API URL <span className='text-gray-400 dark:text-gray-500 text-xs'>(optional)</span>
                        </label>
                        <div className='flex gap-3'>
                            <input 
                                id="apiUrl"
                                className='flex-1 px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500'
                                placeholder='Enter custom API URL'
                                {...register("apiUrl")} 
                            />
                            <button 
                                type='button'
                                className='px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-xl transition-all duration-200 hover:shadow-md active:scale-95 whitespace-nowrap'
                            >
                                Test
                            </button>
                        </div>
                        <p className='text-xs text-gray-500 dark:text-gray-400'>Override default API URL if needed</p>
                    </div>

                  
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="refreshInterval" className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            Refresh Interval <span className='text-gray-400 dark:text-gray-500 text-xs'>(seconds)</span>
                        </label>
                        <input 
                            id="refreshInterval"
                            className='w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500'
                            placeholder='e.g., 60'
                            type='number'
                            {...register("refreshInterval")} 
                        />
                    </div>

             
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="displayMode" className='text-sm font-semibold text-gray-700 dark:text-gray-300'>
                            Display Mode <span className='text-red-500'>*</span>
                        </label>
                        <select 
                            id="displayMode"
                            className='w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 dark:bg-gray-900 focus:bg-white dark:focus:bg-gray-900 appearance-none cursor-pointer text-gray-900 dark:text-white'
                            {...register("displayMode")}
                        >
                            <option value="chart">Chart View</option>
                            <option value="table">Table View</option>
                            <option value="card">Card View</option>
                        </select>
                        <p className='text-xs text-gray-500 dark:text-gray-400'>Choose how the stock data will be displayed</p>
                    </div>

                    <div className='flex justify-end items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-800'>
                        <button 
                            type='button'
                            className='px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl transition-all duration-200 hover:shadow-md active:scale-95'
                            onClick={() => setOpenModal(false)}
                        >
                            Cancel
                        </button>
                        <button 
                            type='submit' 
                            className='px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-600 dark:hover:to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95'
                        >
                            Add Widget
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default addWidgetModal
