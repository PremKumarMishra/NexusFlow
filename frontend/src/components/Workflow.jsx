import React, { useState } from 'react'
import Topbar from './Topbar'
import Sidebar from './Sidebar'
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
		<div className='flex flex-col'>
			<header>
				<Topbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}></Topbar>
			</header>
			<main>
				<Sidebar isOpen={menuOpen}></Sidebar>
			</main>
		</div>
	)
}

export default Workflow
