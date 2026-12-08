import React, { useState } from 'react'
import Topbar from './Topbar'
import Sidebar from './Sidebar'
import Canvas from './Canvas'
import { Navigate } from 'react-router-dom'
import {useAuth} from '../context/AuthContext';

const Workflow = () => {
    const [menuOpen,setMenuOpen] = useState(true);
	const {accessToken,setAccessToken} = useAuth();
	if (!accessToken)
	{
		return <Navigate to='/' replace/>
	}
	return (
		<div className='flex flex-col h-screen'>
			<header>
				<Topbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}></Topbar>
			</header>
			<main className='flex flex-1 min-h-0'>
				<Sidebar isOpen={menuOpen}></Sidebar>
                <Canvas></Canvas>   
			</main>
		</div>
	)
}

export default Workflow
