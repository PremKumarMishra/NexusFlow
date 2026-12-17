import React, { useEffect, useRef, useState } from 'react'
import { GitBranch,Zap,Database,ArrowRight,Cpu,RadioTower,CloudDownload,SlidersHorizontal,TrendingUp,Shuffle,Timer,GitMerge,AlertTriangle,Webhook,ChartArea} from 'lucide-react'
import SubPanel from './SubPanel'
import { nodes } from '../Nodes/nodeRegistry'


const RootPanel = ({onMouseEnter,onMouseLeave}) => {
    const [subPanelOpen,setSubPanelOpen] = useState(false);
    const [childProps,setChildProps] = useState({...nodes.data,category : 'data'});
    const panelCloseTimerRef = useRef(null);
    
    const onPanelHover = (e) =>
    {
        if (e.target.name === 'data')
        {
            setChildProps({...nodes.data,category : 'data'});
        }
        else if (e.target.name === 'logic')
        {
            setChildProps({...nodes.logic,category : 'logic'});
        }
        else if (e.target.name === 'action')
        {
            setChildProps({...nodes.action,category : 'action'});
        }
        clearTimeout(panelCloseTimerRef.current);
        setSubPanelOpen(true);
    }

    const onPanelUnHover = () =>
    {
        panelCloseTimerRef.current = setTimeout(() => setSubPanelOpen(false),180);
    }

    //Clear Timer Reference
    useEffect(() => {
        return () => clearTimeout(panelCloseTimerRef.current);
    },[])

    return (
        <div className='absolute left-full ml-2 mb-4 bottom-0 z-45 lg:w-64 lg:max-h-80 flex flex-col gap-2 bg-white rounded-md border border-blue-200 shadow-xl p-3' onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
            <button name='data' type='button' onMouseEnter={onPanelHover} onMouseLeave={onPanelUnHover} className='flex gap-1 items-center w-full text-sm text-left rounded-lg px-3 py-2 hover:bg-blue-50 text-blue-900'>
                <Database size={16}></Database>
                <span>Data Sources</span> 
                <ArrowRight className='ml-auto' size={16}></ArrowRight>
            </button>
            <button name='logic' type='button' onMouseEnter={onPanelHover} onMouseLeave={onPanelUnHover} className='flex gap-1 items-center w-full text-sm text-left rounded-lg px-3 py-2 hover:bg-blue-50 text-blue-900'>
                <GitBranch size={16}></GitBranch>
                <span>Logic &amp; Filters</span> 
                <ArrowRight className='ml-auto' size={16}></ArrowRight>
            </button>
            <button name='action' type='button' onMouseEnter={onPanelHover} onMouseLeave={onPanelUnHover} className='flex gap-1  items-center w-full text-sm text-left rounded-lg px-3 py-2 hover:bg-blue-50 text-blue-900'>
                <Zap size={16}></Zap>
                <span>Actions</span> 
                <ArrowRight className='ml-auto' size={16}></ArrowRight>
            </button>
            {
                subPanelOpen && (
                    <SubPanel onMouseEnter={onPanelHover} onMouseLeave={onPanelUnHover} nodeProps={childProps}></SubPanel>
                )
            }
        </div>
    )
}

export default RootPanel
