import React, { useCallback } from 'react'
import createSvg from '../assets/create.svg'

const Canvas = ({currentWorkflow}) => {
    const onDragOver = useCallback((e) =>
    {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    },[]) 

    const onDrop = useCallback((e) => {
        e.preventDefault();
        if (!currentWorkflow) return ;
        const type = e.dataTransfer.getData("application/reactflow");
        console.log(type);
        
        
    },[currentWorkflow]);

    return (
        <div className='relative min-w-0 flex flex-1 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:20px_20px]' onDragOver={onDragOver} onDrop={onDrop}>
            {
                (!currentWorkflow && 
                    <div className="absolute inset-0 z-10 flex flex-col gap-1 items-center justify-center pointer-events-none">
                        <img src={createSvg} alt="No Data" className='lg:w-56 lg:h-56'/>
                        <h3 className='text-xl text-blue-900 font-medium'>Select or create a workflow to start building.</h3>
                    </div>
                )
            }
            {/* <div role="status" aria-label="Loading"
                className={`animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 h-6 w-6`}/> */}
        </div>
    )
}

export default Canvas
