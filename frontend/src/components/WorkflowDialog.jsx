import React, { useState } from 'react'
import {createPortal} from 'react-dom';

const WorkflowDialog = ({onWorkflowCreate}) => {
    const [workflowName,setWorkflowName] = useState('');
    const [workflowDesc,setWorkflowDesc] = useState('');
    const [showError,setShowError] = useState(false);

    const onDone = () =>
    {
        if (!workflowName.trim() || !workflowDesc.trim())
        {
            setShowError(true);
            return;
        }
        onWorkflowCreate(workflowName,workflowDesc);
    }

    return createPortal(
        <div onClick={()=>onWorkflowCreate(workflowName,workflowDesc)} className='flex fixed inset-0 z-50 items-center justify-center'>
            <div onClick={(e) => e.stopPropagation()} className='flex flex-col shadow-modal rounded-xl bg-white px-7 py-6 lg:min-w-84 lg:min-h-48 gap-3 border border-slate-300'>
                <h1 className='uppercase mb-2 text-lg font-medium'>Create workflow</h1>
                <div className='flex flex-col gap-1'>
                    <h3 className='uppercase'>Name</h3>
                    <input className='px-3.5 py-2 text-sm placeholder-slate-400 border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-md' name='workflow_name' type="text" value={workflowName} onChange={(e) => setWorkflowName(e.target.value)} placeholder='Enter workflow name'/>
                </div>
                <div className='flex flex-col gap-1'>
                    <h3 className='uppercase'>Description</h3>
                    <input className='px-3.5 py-2 text-sm placeholder-slate-400 border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-md' name='workflow_desc' type="text" value={workflowDesc} onChange={(e) => setWorkflowDesc(e.target.value)} placeholder='Enter workflow description'/>
                </div>
                {
                    showError && (
                        <p className='text-xs text-red-600 text-left'>Please fill in all the details</p>
                    )
                }
                <button className='px-3.5 py-2.5 rounded-md bg-blue-600/90 hover:bg-blue-700/90 border-2 border-blue-200 text-white font-medium text-sm cursor-pointer transition-colors' onClick={onDone}>Done</button>
            </div>
        </div>
    ,document.body)
}

export default WorkflowDialog
