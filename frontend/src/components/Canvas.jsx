import React, { useCallback } from 'react'
import createSvg from '../assets/create.svg'
import { ReactFlow,ReactFlowProvider,Background,MiniMap,Controls, BackgroundVariant, useReactFlow,addEdge,useNodesState,useEdgesState } from '@xyflow/react'
import { nodes,getNodeMeta } from './Nodes/nodeRegistry'
import {workflowNodeTypes} from './Nodes/WorkflowNode';

const Canvas = ({currentWorkflow}) => {
    const [nodes,setNodes,onNodesChange] = useNodesState([]);
    const [edges,setEdges,onEdgesChange] = useEdgesState([]);
    const {screenToFlowPosition} = useReactFlow();

    const onDragOver = useCallback((e) =>
    {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    },[]) 

    const onDrop = useCallback((e) => {
        e.preventDefault();
        if (!currentWorkflow) return ;
        const rawDropData = e.dataTransfer.getData("application/reactflow");
        if (!rawDropData) return;
        const {nodeType,category} = JSON.parse(rawDropData);
        console.log(nodeType,category);
        
        const nodeMeta = getNodeMeta(nodeType,category);
        if (!nodeMeta) return;
        
        const position = screenToFlowPosition({
            x: e.clientX,
            y: e.clientY
        });
        
        const newNode = {
            id : `${nodeType}_${crypto.randomUUID().slice(0,8)}`,
            type : nodeType,
            position,
            data : {
                label : nodeMeta.label,
                config : {...nodeMeta.defaultConfig}
            }
        }
        setNodes((nds) => (nds.concat(newNode)));
        
    },[currentWorkflow,screenToFlowPosition,setNodes]);

    const onConnect = useCallback((params) => {
        setEdges((edge) => addEdge({
            ...params,
            id: `edge_${crypto.randomUUID().slice(0, 8)}`,
            type: 'default',
            animated: true,
            style: { stroke: '#2563eb', strokeWidth: 2 },
          },edge))
    },[setEdges])

    const isValidConnection = useCallback((connection) => {
        return connection.target !== connection.source
    },[])

    return (
        <div className='relative min-w-0 flex flex-1' onDragOver={onDragOver} onDrop={onDrop}>
            {
                (!currentWorkflow && 
                    <div className="absolute inset-0 z-10 flex flex-col gap-1 items-center justify-center pointer-events-none">
                        <img src={createSvg} alt="No Data" className='lg:w-56 lg:h-56'/>
                        <h3 className='text-xl text-blue-900 font-medium'>Select or create a workflow to start building.</h3>
                    </div>
                )
            }
            <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={workflowNodeTypes}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                isValidConnection={isValidConnection}
                deleteKeyCode={['Backspace','Delete']}
                proOptions={{'hideAttribution' : true}}
            >
                <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color='black'/>
                <Controls/>
                <MiniMap zoomable pannable></MiniMap>
            </ReactFlow>
        </div>
    )
}

export default Canvas
