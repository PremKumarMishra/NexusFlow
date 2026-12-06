import React from 'react'
import { LucidePlus,Workflow,Computer,ArrowRight } from 'lucide-react'

const Sidebar = ({isOpen}) => {
  return (
    <aside className={`fixed h-screen left-0 z-40  w-64 bg-blue-50 border-r border-r-blue-200 shadow-2xl transition-transform ease-in-out duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className='flex flex-col px-2 py-4 items-center h-full'>
            <span className='flex gap-2 w-full shrink-0 bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                <LucidePlus></LucidePlus>
                <button>Create Workflow</button>
            </span>
            <div className='flex flex-1 flex-col overflow-y-auto w-full min-h-0 gap-1 my-2'>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
                <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                    <Computer></Computer>
                    <button>Workflow1</button>
                </span>
            </div>
            <span className='flex gap-2.5 w-full shrink-0 items-center px-3 py-2 text-blue-900 hover:bg-blue-100/80 font-medium text-sm transition-colors cursor-pointer rounded-lg'>
                <Workflow></Workflow>
                <button>Nodes</button>
                <ArrowRight className='ml-auto'></ArrowRight>
            </span>
        </div>
    </aside>
  )
}

export default Sidebar
