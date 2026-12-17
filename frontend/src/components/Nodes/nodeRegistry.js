
import {Cpu,RadioTower,CloudDownload,SlidersHorizontal,TrendingUp,Shuffle,Timer,GitMerge,AlertTriangle,Webhook,ChartArea} from 'lucide-react'

export const getNodeMeta = (nodeType,category) =>
{    
    const child = nodes?.[category].child;
    return child.find((ele) => ele.type === nodeType) || null;
}

export const CATEGORY_STYLES = {
  data: {
    badge: 'Source',
    iconClass: 'bg-blue-50 text-blue-600 border-blue-100',
    handleColor: '#2563eb',
  },
  logic: {
    badge: 'Logic',
    iconClass: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    handleColor: '#4f46e5',
  },
  action: {
    badge: 'Action',
    iconClass: 'bg-amber-50 text-amber-600 border-amber-100',
    handleColor: '#d97706',
  },
};

export const nodes = {
    data : {
        mClass : 'mb-25',
        child : [
            {
                label : 'Device Sensor',
                type: 'device_sensor',
                icon : Cpu,
                inputs: [],
                outputs: [{id : 'out',label : 'Stream'}],
                defaultConfig : {
                    deviceId : 'turbine-01',
                    metric : 'temperature',
                    unit : '°C'
                }
            },
            {
                label : 'Telemetry Simulator',
                type: 'telemetry_simulator',
                icon: RadioTower,
                inputs : [],
                outputs : [{id : 'out',label:'Stream'}],
                defaultConfig: {
                    metric : 'temperature',
                    minValue : 50,
                    maxValue : 90,
                    intervalMs : 1500
                }
            },
            {
                label : 'Remote Ingestion',
                type: 'remote_ingestion',
                icon: CloudDownload,
                inputs : [],
                outputs : [{id : 'out',label:'Stream'}],
                defaultConfig: {
                    endpointKey: 'plant-a-ingest',
                    fieldPath: 'temperature',
                }
            }
        ],
    },
    logic : {
        mClass : 'mb-14',
        child : [
            {
                label : 'Threshold Filter',
                type : 'threshold_filter',
                icon : SlidersHorizontal,
                inputs : [{id : 'in',label : 'In'}],
                outputs : [{id : 'out',label:'Pass'}],
                defaultConfig: {
                    operator : '>',
                    threshold : 80
                }
            },
            {
                label : 'Moving Average',
                type : 'moving_average',
                icon: TrendingUp,
                inputs : [{id : 'in',label : 'In'}],
                outputs : [{id : 'out',label:'Avg'}],
                defaultConfig: {
                    windowSize :  5
                }
            },
            {
                label : 'Transform',
                type : 'transform',
                icon: Shuffle,
                inputs : [{id : 'in',label : 'In'}],
                outputs : [{id : 'out',label:'Out'}],
                defaultConfig: {
                    operation : 'mul',
                    operand : 1
                }
            },
            {
                label : 'Cooldown',
                type : 'cooldown',
                icon: Timer,
                inputs : [{id : 'in',label : 'In'}],
                outputs : [{id : 'out',label:'Out'}],
                defaultConfig:
                {
                    durationMs : 5000,
                }
            },
            {
                label : 'Logic Gate',
                type : 'logic_gate',
                icon: GitMerge,
                inputs : [{id : 'in-a',label : 'A'},{id : 'in-b',label : 'B'}],
                outputs : [{id : 'out',label:'Out'}],
                defaultConfig:
                {
                    gate: 'AND'
                }
            }
        ],
    },
    action : {
        mClass : 'mb-0',
        child : [
            {
                label : 'Alert',
                type : 'alert',
                icon : AlertTriangle,
                inputs : [{id : 'in',label : 'In'}],
                outputs : [],
                defaultConfig:
                {
                    channel : 'sms',
                    receipient : '+1234567890',
                    severity : 'critical',
                    messageTemplate : 'Alert : {{value}}'
                }
            },
            {
                label : 'Webhook',
                type : 'webhook',
                icon: Webhook,
                inputs : [{id : 'in',label : 'In'}],
                outputs : [],
                defaultConfig:
                {
                    url: 'https://api.example.com/hook',
                    method: 'POST',
                }
            },
            {
                label : 'Live Chart',
                type : 'live_chart',
                icon: ChartArea,
                inputs : [{id : 'in',label : 'In'}],
                outputs : [],
                defaultConfig: {
                    chartTitle: 'Live Telemetry',
                    maxPoints: 50,
                },
            }
        ],
    }
}