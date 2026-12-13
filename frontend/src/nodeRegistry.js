

export const nodes = {
    data : {
        mClass : 'mb-25',
        child : [
            {
                name : 'Device Sensor',
                type: 'device_sensor',
                icon : Cpu
            },
            {
                name : 'Telemetry Simulator',
                type: 'telemetry_simulator',
                icon: RadioTower
            },
            {
                name : 'Remote Ingestion',
                type: 'remote_ingestion',
                icon: CloudDownload
            }
        ],
    },
    logic : {
        mClass : 'mb-14',
        child : [
            {
                name : 'Threshold Filter',
                type : 'threshold_filter',
                icon : SlidersHorizontal
            },
            {
                name : 'Moving Average',
                type : 'moving_average',
                icon: TrendingUp
            },
            {
                name : 'Transform',
                type : 'transform',
                icon: Shuffle
            },
            {
                name : 'Cooldown',
                type : 'cooldown',
                icon: Timer
            },
            {
                name : 'Logic Gate',
                type : 'logic_gate',
                icon: GitMerge
            }
        ],
    },
    action : {
        mClass : 'mb-0',
        child : [
            {
                name : 'Alert',
                type : 'alert',
                icon : AlertTriangle
            },
            {
                name : 'Webhook',
                type : 'webhook',
                icon: Webhook
            },
            {
                name : 'Live Chart',
                type : 'live_chart',
                icon: ChartArea
            }
        ],
    }
}