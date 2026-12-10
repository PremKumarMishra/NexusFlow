import React, { useEffect, useState } from 'react'
import { LucidePlus,Workflow,Computer,ArrowRight} from 'lucide-react'
import noDataSvg from "../assets/no_data.svg";
import WorkflowDialog from './WorkflowDialog';
import Modal from './Modal';
import { useNetwork } from '../context/NetworkContext';

const Sidebar = ({isOpen}) => {
    const [workflows,setWorkflows] = useState([]);
    const [isLoadingWorkflow,setIsLoadingWorkflow] = useState(true);
    const [createWorkFlowOpen,setCreateWorkFlowOpen] = useState(false);
    const [modal,setModal] = useState({
        isOpen: false,
        type: 'info',
        title: '',
        message: '',
    })
    const client = useNetwork();

    //Modal Helper Functions
    const showModalError = (message,title='Error') =>
    {
        setModal({isOpen:true,type:'error',message,title});
    }

    const createWorkFlow = (workflowName,workflowDesc) => 
    {
        setCreateWorkFlowOpen(false);
        client.post('/profile/workflows')
        .then((resp) => {
            console.log(resp);
            
        })
        .catch((err) => {
            const message = err.response?.data?.status || 'Failed to create workflow.';
            showModalError(message);
        })
    }

    useEffect(() => {
        const getWorkflows = async() =>
        {
            try
            {
                const workflows = await client.get("/profile/workflows");
                console.log(workflows);
                setWorkflows(workflows.data?.workflows || []);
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
        <Modal isOpen={modal.isOpen} type={modal.type} title={modal.title} message={modal.message}/>
        <div className='flex flex-col px-2 py-4 items-center h-full'>
            <button onClick={() => setCreateWorkFlowOpen(true)} type='button' className='flex gap-2 w-full shrink-0 bg-blue-600 text-white items-center justify-center px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-700 cursor-pointer transition-all font-medium text-sm shadow-card'>
                <LucidePlus size={16}></LucidePlus>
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
                        <span className='flex gap-2 w-full  bg-white text-blue-700 items-center justify-start px-3 py-2 border border-blue-200 rounded-lg hover:bg-blue-100/50 cursor-pointer transition-all font-medium text-sm shadow-card'>
                            <Computer size={16}></Computer>
                            <button>Workflow1</button>
                        </span>
                        <span className='flex gap-2 w-full  bg-white text-blue-900/80 items-center justify-start px-3 py-2 border border-transparent rounded-lg hover:bg-blue-100/80 hover:text-blue-950 cursor-pointer transition-all font-medium text-sm'>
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
                        </span>
                    </>
                )}
            </div>
            <button type='button' className='flex gap-2.5 w-full shrink-0 items-center px-3 py-2 text-blue-900 hover:bg-blue-100/80 font-medium text-sm transition-colors cursor-pointer rounded-lg'>
                <Workflow size={16}></Workflow>
                <span>Nodes</span>
                <ArrowRight className='ml-auto' size={16}></ArrowRight>
            </button>
        </div>
        {createWorkFlowOpen && (
            <WorkflowDialog onWorkflowCreate={createWorkFlow}></WorkflowDialog>
        )}
    </aside>
  )
}

export default Sidebar
