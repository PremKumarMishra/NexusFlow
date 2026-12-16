import React from 'react'
import { GitBranch,Zap,Database,ArrowRight} from 'lucide-react'
const SubPanel = ({onMouseEnter,onMouseLeave,nodeProps}) => {
    const {mClass,child,category} = nodeProps;
    
    const onDragStart = (e,nodeType) =>
    {   
        e.dataTransfer.setData('application/reactflow',JSON.stringify({nodeType,category}));
        e.dataTransfer.effectAllowed = 'move';
        
    }
    return (
        <div className={`absolute left-full ml-2 ${mClass} bottom-0 z-45 lg:w-84 lg:max-h-80 flex flex-col gap-2 bg-white rounded-md border border-blue-200 shadow-xl p-3 overflow-y-auto`} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
            {
                child.map((n) => (
                    <button draggable onDragStart={(e) => onDragStart(e,n.type)} key={n.type} className='flex gap-1 items-center w-full text-sm text-left rounded-lg px-3 py-2 hover:bg-blue-50 text-blue-900'>
                        <n.icon size={16}></n.icon>
                        <span>{n.label}</span> 
                    </button>
                ))
            }
        </div>
    )
}

export default SubPanel
