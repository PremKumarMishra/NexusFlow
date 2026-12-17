import React from 'react'
import { useReactFlow } from '@xyflow/react';
import WorkflowNodeShell from './WorkflowNodeShell'

const INPUT_CLS =
  'nodrag w-full rounded-md border border-slate-200 bg-slate-50/70 px-2 py-1 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-500 focus:outline-none';

const SELECT_CLS =
  'nodrag w-full rounded-md border border-slate-200 bg-slate-50/70 px-2 py-1 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none cursor-pointer';


const useNodeConfig = (id,data) => 
{
    const {updateNodeData} = useReactFlow();
    const config = data?.config || {};
    const update = (patch) =>
    {
        updateNodeData(id,{
            data, 
            config : {...config,...patch}
        });
    }
    return [config,update]
}

  const Field = ({label,children}) =>
{
    return (
        <label className='flex flex-col gap-1'>
            <span className='text-sm font-medium text-slate-500'>{label}</span>
            {children}
        </label>
    )
}

const DeviceSensor = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'device_sensor' label={data.label} category='data' selected={selected}>
        <Field label='Device ID'>
            <input className={INPUT_CLS} type="text" value={cfg.deviceId || ''} onChange={(e) => update({deviceId:e.target.value})}/>
        </Field>
        <div className='flex flex-col gap-2'>
            <Field label='Metric'>
                <select className={SELECT_CLS} value={cfg.metric || 'temperature'} onChange={(e) => update({metric : e.target.value})}>
                    <option value="temperature">Temperature</option>
                    <option value="vibration">Vibration</option>
                    <option value="rpm">RPM</option>
                    <option value="pressure">Pressure</option>
                </select>
            </Field>
            <Field label='Unit'>
                <input className={INPUT_CLS} value={cfg.unit || 0} type="number" placeholder="°C" onChange={(e) => update({unit : e.target.value})}/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const TelemetrySimulator = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'telemetry_simulator' label={data.label} category='data' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Metric'>
                <select className={SELECT_CLS} value={cfg.metric || 'temperature'} onChange={(e) => update({metric : e.target.value})}>
                    <option value="temperature">Temperature</option>
                    <option value="vibration">Vibration</option>
                    <option value="rpm">RPM</option>
                    <option value="pressure">Pressure</option>
                </select>
            </Field>
            <Field label='Min'>
                <input className={INPUT_CLS} value={cfg.minValue || 0} onChange={(e) => update({minValue:e.target.value})} type="number" placeholder="50"/>
            </Field>
            <Field label='Max'>
                <input className={INPUT_CLS} value={cfg.maxValue || 0} onChange={(e) => update({maxValue : e.target.value})} type="number" placeholder="°90"/>
            </Field>
            <Field label='Interval'>
                <input className={INPUT_CLS} value={cfg.intervalMs || 1500} onChange={(e) => update({intervalMs : e.target.value()})} type="number" placeholder="1500"/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const RemoteIngestion = ({id,data,selected}) =>
{
    return(
    <WorkflowNodeShell id={id} type = 'remote_ingestion' label={data.label} category='data' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Endpoint'>
                <input className={INPUT_CLS} value={cfg.endpointKey || ''} onChange={(e) => update({endpointKey : e.target.value})} type="text" placeholder="endpoint url"/>
            </Field>
            <Field label='Field'>
                <input className={INPUT_CLS} value={cfg.fieldPath || ''} onChange={(e) => update({fieldPath : e.target.value})} type="text" placeholder="/temperature"/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const ThresholdFilter = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'threshold_filter' label={data.label} category='logic' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Operator'>
                <select value={cfg.operator || '<'} onChange={(e) => update({operator : e.target.value})} className={SELECT_CLS}>
                    <option value="<">&lt;</option>
                    <option value=">">&gt;</option>
                    <option value="=">=</option>
                </select>
            </Field>
            <Field label='Threshold'>
                <input className={INPUT_CLS} value={cfg.threshold || 0} onChange={(e) => update({threshold : e.target.value})} type="number" placeholder="50"/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const MovingAverage = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'moving_average' label={data.label} category='logic' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Samples'>
                <input className={INPUT_CLS} value={cfg.windowSize || 5} onChange={(e)=> update({windowSize : e.target.value})} type="number" placeholder="5"/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const Transform = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'transform' label={data.label} category='logic' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Operation'>
                <select className={SELECT_CLS} value={cfg.operation || 'add'} onChange={(e) => update({operation : e.target.value})}>
                    <option value="add">add</option>
                    <option value="sub">sub</option>
                    <option value="mul">mul</option>
                    <option value="div">div</option>
                </select>
            </Field>
            <Field label='Operand'>
                <input className={INPUT_CLS} value={cfg.operand || 0} onChange={(e) => update({operand : e.target.value})} type="number" placeholder="0"/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const CoolDown = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'cooldown' label={data.label} category='logic' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Duration'>
                <input className={INPUT_CLS} value={cfg.durationMs || 1500} onChange={(e) => update({durationMs : e.target.value})} type="number" placeholder="1500"/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const LogicGate = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'logic_gate' label={data.label} category='logic' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Gate'>
                <select className={SELECT_CLS} value={cfg.gate || 'and'} onChange={(e) => update({gate : e.target.value})}>
                    <option value="and">and</option>
                    <option value="or">or</option>
                    <option value="xor">xor</option>
                    <option value="xnor">xnor</option>
                </select>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const Alert = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'alert' label={data.label} category='action' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Channel'>
                <select className={SELECT_CLS} value={cfg.channel || 'sms'} onChange={(e) => update({channel : e.target.value})}>
                    <option value="sms">sms</option>
                    <option value="email">email</option>
                    <option value="in_app">in-app</option>
                </select>
            </Field>
            <Field label='Severity'>
                <select className={SELECT_CLS} value={cfg.severity} onChange={(e)=>update({severity:e.target.value})}>
                    <option value="warning">warning</option>
                    <option value="critical">critical</option>
                </select>
            </Field>
            <Field label='Receipient'>
                <input className={INPUT_CLS} value={cfg.receipient || ''} type="text" placeholder='+911234567890' onChange={(e)=>update({receipient:e.target.value})}/>
            </Field>
            <Field label='Template'>
                <input className={INPUT_CLS} value={cfg.messageTemplate || ''} type="text" placeholder='Alert : {{value}}' onChange={(e)=>update({messageTemplate:e.target.value})}/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const Webhook = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'webhook' label={data.label} category='action' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Url'>
                <input className={INPUT_CLS} value={cfg.url || ''} onChange={(e)=>update({url:e.target.value})} type="text" placeholder='https://yoururl.com'/>
            </Field>
            <Field label='Method'>
                <select className={SELECT_CLS} value={cfg.method || 'put'} onChange={(e)=> update({method:e.target.value})}>
                    <option value="post">post</option>
                    <option value="put">put</option>
                </select>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

const LiveChart = ({id,data,selected}) =>
{
    const [cfg,update] = useNodeConfig(id,data);
    return(
    <WorkflowNodeShell id={id} type = 'live_chart' label={data.label} category='action' selected={selected}>
        <div className='flex flex-col gap-2'>
            <Field label='Title'>
                <input className={INPUT_CLS} value={cfg.chartTitle} onChange={(e) => update({chartTitle:e.target.value})} type="text" placeholder='title'/>
            </Field>
            <Field label='Max Points'>
                <input className={INPUT_CLS} type="text" placeholder='10' value={cfg.maxPoints} onChange={(e)=>update({maxPoints:e.target.value})}/>
            </Field>
        </div>
    </WorkflowNodeShell>
    );
}

export const  workflowNodeTypes =  {
    'device_sensor' : DeviceSensor,
    'telemetry_simulator' : TelemetrySimulator,
    'remote_ingestion' : RemoteIngestion,
    'threshold_filter' : ThresholdFilter,
    'moving_average' : MovingAverage,
    'transform' : Transform,
    'cooldown' : CoolDown,
    'logic_gate' : LogicGate,
    'alert' : Alert,
    'webhook' : Webhook,
    'live_chart' : LiveChart


}
