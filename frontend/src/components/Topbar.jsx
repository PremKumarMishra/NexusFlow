import React from 'react'
import {Menu,User2} from 'lucide-react'

const Topbar = ({menuOpen,setMenuOpen,currentWorkflow}) => {
  return (
    <div className='flex justify-between items-center bg-gradient-to-br from-slate-50 via-white to-blue-50/50 border-b-2 border-zinc-300 px-4 py-3'>
		<div className='flex gap-2 items-center'>
			<Menu className={`${menuOpen ? 'bg-blue-50' : 'bg-white'} hover:bg-blue-50 rounded-xl p-2 cursor-pointer`} size={38} onClick={() => setMenuOpen(!menuOpen)}></Menu>
        	<h2 className='uppercase font-semibold text-2xl tracking-wide'>NexusFlow</h2>
			<h3 className='ml-5 px-4 py-0.5 bg-blue-50 rounded-md border-2 border-gray-200'>{currentWorkflow || 'None'}</h3>
		</div>
		<div className='flex gap-2 items-center'>
			<button className='px-4 py-2 bg-blue-600 hover:bg-blue-700 transition-all text-white rounded-md cursor-pointer'>Deploy</button>
			<div className='flex items-center justify-center p-2 bg-blue-50 rounded-full border-2 border-zinc-200'>
				<User2 className='cursor-pointer'></User2>
			</div>
		</div>
    </div>
  )
}

export default Topbar
