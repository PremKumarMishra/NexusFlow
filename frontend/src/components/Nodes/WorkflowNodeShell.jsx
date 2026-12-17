import React, { useCallback } from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'
import { getNodeMeta,CATEGORY_STYLES } from './nodeRegistry';
import { X } from 'lucide-react'; 

const WorkflowNodeShell = ({id,type,label,category,selected,children}) => {
    const {deleteElements} = useReactFlow();
    const meta = getNodeMeta(type,category);
    const style = CATEGORY_STYLES[category];
    const Icon = meta.icon;
    console.log(Icon,type,category);
    
    
    const onDelete = useCallback((e) => {
        e.stopPropagation();
        deleteElements({nodes : [{id}]})
    })
    
    return (
        <div className={`flex px-3 py-2 flex-col gap-2 bg-blue-50/90 rounded-xl border transition-shadow shadow-md ${selected ? 'border-blue-500 ring-2 ring-blue-200 shadow-lg' : 'border-slate-200'}`}>
            {
                meta.inputs.map((port,idx) => (
                    <Handle key={port.id} id={port.id} type='target' position={Position.Left} title={port.label} style={{top : `${((idx+1) / (meta.inputs.length +1)) * 100}%`}}
                    />
                ))
            }
            {
                meta.outputs.map((port,idx) => (
                    <Handle key={port.id} id={port.id} type='source' position={Position.Right} title={port.label} style={{top : `${((idx+1) / (meta.outputs.length +1)) * 100}%`}}/>
                ))
            }
            {/* Header */}
            <div className='flex flex-col'>
                <div className='flex items-center gap-2'>
                    <Icon className={style.iconClass} size={20}></Icon>
                    <span className='truncate text-lg font-semibold text-slate-900'>{label || meta.label}</span>
                    <span className='text-[10px] ml-auto font-medium uppercase tracking-wider text-slate-400'>{style.badge}</span>
                    <button type='button' className='nodrag p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer' aria-label={`Delete ${meta.label}`} onClick={onDelete}>
                        <X size={14}></X>
                    </button>
                </div>
                <div className='flex flex-col gap-2 p-3'>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default WorkflowNodeShell
