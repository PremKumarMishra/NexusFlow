import React from 'react'

const NodePanel = () => {
    return (
        <div className='absolute left-full ml-2 mb-2 bottom-0 z-45 lg:w-64 lg:max-h-80 flex flex-col gap-2 bg-white rounded-md border-r border-blue-200 shadow-xl p-3 overflow-y-auto'>
            <button className='w-full text-sm text-left rounded-lg px-3 py-2 hover:bg-blue-50 text-blue-900'>Data Sources</button>
            <button className='w-full text-sm text-left rounded-lg px-3 py-2 hover:bg-blue-50 text-blue-900'>Logic &amp; Filters</button>
            <button className='w-full text-sm text-left rounded-lg px-3 py-2 hover:bg-blue-50 text-blue-900'>Actions</button>
        </div>
    )
}

export default NodePanel
