import React, { useEffect, useRef, useState } from 'react'
import { LucidePlus,Workflow,Computer,ArrowRight} from 'lucide-react'
import noDataSvg from "../assets/no_data.svg";
import RootPanel from './NodePanels/RootPanel';
import WorkflowDialog from './WorkflowDialog';
import { useNetwork } from '../context/NetworkContext';
import { useModal } from '../context/ModalContext';

const Sidebar = ({isOpen,setCurrentWorkflow}) => {
    const [workflows,setWorkflows] = useState([]);
    const [isLoadingWorkflow,setIsLoadingWorkflow] = useState(true);
    const [createWorkFlowOpen,setCreateWorkFlowOpen] = useState(false);
    const [isCreating,setIsCreating] = useState(false);
    const [selectedWorkflow,setSelectedWorkflow] = useState(null);
    const [nodesPanelOpen,setNodesPanelOpen] = useState(false);
    const panelCloseTimerRef = useRef(null);
    const {showError} = useModal();
    const client = useNetwork();

    const onPanelHover = () =>
    {
        clearTimeout(panelCloseTimerRef.current);
        setNodesPanelOpen(true);
    }

    const onPanelUnhover = () =>
    {
        panelCloseTimerRef.current = setTimeout(()=>setNodesPanelOpen(false),180);
    }

    //Update States On Selecting Workflow
    const selectCurrentWorkflow = (workFlow) => 
    {
        setSelectedWorkflow(workFlow._id);
        setCurrentWorkflow(workFlow.name);
    }

    //Create New Workflow
    const createWorkFlow = (workflowName,workflowDesc) => 
    {
        setCreateWorkFlowOpen(false);
        if (!workflowName || !workflowDesc) return ;
        setIsCreating(true);

        client.post('/profile/workflows',{name : workflowName})
        .then((resp) => {
            const workflow = resp.data?.workflow || {};
            console.log(workflow);
            
            if (workflow)
            {
                setWorkflows((prev) => ([...prev,workflow]));
            }
            
        })
        .catch((err) => {
            const message = err.response?.data?.status || 'Failed to create workflow.';
            showError(message);
        })
        .finally(() =>
        {
            setIsCreating(false);
        });
    }
    //Clear Node Panel Timer 
    useEffect(() =>
    {
        return () => clearTimeout(panelCloseTimerRef.current);
    },[])

    //Fetch User Workflows
    useEffect(() => {
        const getWorkflows = async() =>
        {
            try
            {
                const resp = await client.get("/profile/workflows");
                setWorkflows(resp.data?.workflows || []);
            }
            catch{}
            finally
            {
                setIsLoadingWorkflow(false);
            }
        }
        getWorkflows();
        
    },[client])

  return (
    <aside className={`fixed inset-y-0 left-0 top-[69px] bottom-0 z-40  w-64 bg-blue-50 border-r border-r-blue-200 shadow-2xl transition-transform ease-in-out duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className='flex flex-col px-2 py-4 items-center h-full'>
            <button disabled={isCreating} onClick={() => setCreateWorkFlowOpen(true)} type='button' className='flex gap-2 w-full shrink-0 bg-blue-600 text-white items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-700 cursor-pointer transition-all font-medium text-sm shadow-card'>
                {
                    !isCreating ? (
                        <LucidePlus size={16}></LucidePlus>
                    ) :
                    (
                        <div role="status" aria-label='loading' className='w-4 h-4 rounded-full animate-spin border-2 border-slate-200 border-t-blue-600'/>             
                    )
                }
                <span>Create Workflow</span>
            </button>
            <div className='flex flex-1 flex-col overflow-y-auto w-full min-h-0 gap-1 mt-4'>
                {isLoadingWorkflow ? (
                    <div className='flex flex-1 justify-center items-center'>
                        <div role="status" aria-label='loading' className='w-6 h-6 rounded-full animate-spin border-2 border-slate-200 border-t-blue-600'/>
                    </div>
                ) : workflows.length === 0 ?  (
                    <div className="flex flex-col flex-1 justify-center items-center gap-2">
                        <img src={noDataSvg} alt="No Data" className='lg:w-36 lg:h-36'/>
                        <h3 className='text-sm text-blue-900 font-medium'>No Workflows</h3>
                    </div>
                ) : 
                (
                    <>
                    {
                        workflows.map((p) => (
                            <button type='button' onClick={() => selectCurrentWorkflow(p)} key={p._id} className={`flex gap-2 w-full  bg-white ${selectedWorkflow === p._id ? 'text-blue-700 border-blue-200 hover:bg-blue-100/50 shadow-card' : 'text-blue-900/80 border-transparent hover:bg-blue-100/80 hover:text-blue-950'} items-center justify-start px-3 py-2 border rounded-lg cursor-pointer transition-all font-medium text-sm`}>
                                <Computer size={16}></Computer>
                                <span>{p.name}</span>
                            </button>
                        ))
                    }
                        {/* <span className='flex gap-2 w-full  bg-white text-blue-900/80 items-center justify-start px-3 py-2 border border-transparent rounded-lg hover:bg-blue-100/80 hover:text-blue-950 cursor-pointer transition-all font-medium text-sm'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span> */}
                    </>
                )}
            </div>
            <button type='button' onMouseEnter={onPanelHover} onMouseLeave={onPanelUnhover} className='flex gap-2.5 w-full shrink-0 items-center px-3 py-2 text-blue-900 hover:bg-blue-100/80 font-medium text-sm transition-colors cursor-pointer rounded-lg'>
                <Workflow size={16}></Workflow>
                <span>Nodes</span>
                <ArrowRight className='ml-auto' size={16}></ArrowRight>
            </button>
        </div>
        {createWorkFlowOpen && (
            <WorkflowDialog onWorkflowCreate={createWorkFlow}></WorkflowDialog>
        )}
        
        {
            nodesPanelOpen && selectedWorkflow && isOpen && (
                <RootPanel onMouseEnter={onPanelHover} onMouseLeave={onPanelUnhover}></RootPanel>
            )
        }
    </aside>
  )
}

export default Sidebar
