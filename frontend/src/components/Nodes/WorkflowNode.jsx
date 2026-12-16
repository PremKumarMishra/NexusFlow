import React from 'react'
import WorkflowNodeShell from './WorkflowNodeShell'

const Field = ({label,children}) =>
{
    return (
        <label>
            <span>{label}</span>
            {children}
        </label>
    )
}

const DeviceSensor = ({id,data,category,selected}) =>
{
    <WorkflowNodeShell id={id} type = 'device_sensor' label={data.label} category={category} selected={selected}>
        <Field label='Device ID'>
            <input type="text" value={'device_id'}/>
        </Field>
        <div className='flex flex-col'>
            <Field label='Metric'>
                <select>
                    <option value="temperature">Temperature</option>
                    <option value="vibration">Vibration</option>
                    <option value="rpm">RPM</option>
                    <option value="pressure">Pressure</option>
                </select>
            </Field>
        </div>
    </WorkflowNodeShell>
}

export const  workflowNodeTypes =  {
    'device_sensor' : DeviceSensor
}
