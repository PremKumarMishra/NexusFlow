import Workflow from '../models/workflow.js';
export const createWorkflow = async (req,res) =>
{
    const {name,nodes,edges,viewport} = req.body;
    try
    {
        const workflow = await Workflow.create({
            ownerId : req.user._id,
            name,
            nodes,
            edges,
            viewport
        });
        res.status(201).json({workflow})
    }
    catch
    {
        return res.status(500).json({status : 'Failed to create document'});
    }
}

export const getWorkFlow = async (req,res) =>
{
    try
    {
        const workflows = await Workflow.find({
            ownerId : req.user._id
        });
        return res.status(200).json({workflows});
    }
    catch
    {
        return res.status(500).json({status : 'Failed to retrieve data'});    
    }
}

export const updateWorkflow = async (req,res) =>
{   
    const {workflowId,name,nodes,edges,viewport} = req.body;
    const updates = {};
    
    if (name) updates.name = name;
    if (nodes) updates.nodes = nodes;
    if (edges) updates.edges = edges;
    if (viewport) updates.viewport = viewport;
    
    if (!workflowId)
    {
        return res.status(400).json({status : 'Workflow id undefined'});
    }
    if (Object.keys(updates).length !== 0)
    {
        try
        {
            const workflow = await Workflow.findOneAndUpdate({
                _id : workflowId,
                ownerId : req.user._id,
            },
            {
                $set : updates,
            },
            {
                runValidators:true
            }
            );
            
            if (!workflow)
            {
                return res.status(404).json({status : 'Failed to update workflow'});
            }
        }
        catch
        {
            return res.status(500).json({status : 'Failed to update workflow'});
        }
    }
    res.status(200).json({status : 'Update success'});
}

export const deleteWorkflow = async (req,res) =>
{
    const {workflowId} = req.body;
    if (!workflowId)
    {
        return res.status(400).json({status : 'Workflow id undefined'});
    }
    try
    {
        const {deletedCount} = await Workflow.deleteOne({
            _id : workflowId,
            ownerId : req.user._id
        });
        if (deletedCount === 0)
        {
            return res.status(404).json({status : 'Failed to delete workflow'});    
        }
    }
    catch 
    {
        return res.status(500).json({status : 'Failed to delete workflow'});
    }
    res.status(200).json({status : 'Delete success'});
}