import React from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'
import { getNodeMeta } from './nodeRegistry';

const WorkflowNodeShell = ({id,type,label,category,selected,children}) => {
    const {deleteElements} = useReactFlow();
    const meta = getNodeMeta(type,category);
    console.log(meta,category);
    
    return (
        <div className='w-64 bg-amber-400'>
            {
                meta.inputs.map((port,idx) => (
                    <Handle key={port.id} id={port.id} type='target' position={Position.Left} title={port.label}
                    />
                ))
            }
            {
                meta.outputs.map((port,idx) => (
                    <Handle key={port.id} id={port.id} type='source' position={Position.Right} title={port.label}
                    />
                ))
            }
            {/* Header */}
            <div className='flex flex-col'>
                <span>{label} || {meta.label}</span>
                <div>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default WorkflowNodeShell
