import React, { useState } from 'react'
import Topbar from './Topbar'
import Sidebar from './Sidebar'
import Canvas from './Canvas'
import { ReactFlowProvider } from '@xyflow/react'
import { Navigate } from 'react-router-dom'
import {useAuth} from '../context/AuthContext';

const Workflow = () => {
    const [menuOpen,setMenuOpen] = useState(true);
    const [currentWorkflow,setCurrentWorkflow]= useState(null);
	const {accessToken,setAccessToken} = useAuth();
	if (!accessToken)
	{
		return <Navigate to='/' replace/>
	}
	return (
		<div className='flex flex-col h-screen'>
			<header>
				<Topbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} currentWorkflow={currentWorkflow}></Topbar>
			</header>
			<main className='flex flex-1 min-h-0 overflow-hidden'>
				<Sidebar isOpen={menuOpen} setCurrentWorkflow={setCurrentWorkflow}></Sidebar>
                <ReactFlowProvider>
                    <Canvas currentWorkflow={currentWorkflow}></Canvas>
                </ReactFlowProvider>
			</main>
		</div>
	)
}

export default Workflow
