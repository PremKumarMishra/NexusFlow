import React, { useState } from 'react'
import Topbar from './Topbar'
import Sidebar from './Sidebar'

const Workflow = () => {
    const [menuOpen,setMenuOpen] = useState(true);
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
