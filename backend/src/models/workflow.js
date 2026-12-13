import mongoose from "mongoose";

const nodeScheme = mongoose.Schema(
    {
        id : {type:String,required:true},
        type : {type:String,required:true},
        position: {
            x : {type:Number,required:true},
            y: {type:Number,required:true}
        },
        data : {
            label : {type:String,default : ''},
            config : {
                type : mongoose.SchemaTypes.Mixed,
                default : {}
            }
        },
    },
    {
        _id:false
    }
);

const edgeSchema = mongoose.Schema(
    {
        id : {
            type : String,
            required:true,
        },
        source:{
            type : String,
            required:true
        },
        sourceHandle : {
            type : String,
            default:null
        },
        target : {
            type: String,
            required:true
        },
        targetHandle : {
            type:String,
            default :null
        }
    },
    {
        _id:false
    }
);


const workflowSchema = mongoose.Schema(
    {
        name : {
            type : String,
            required:true,
            trim:true,
            unique:true
        },
        ownerId : {
            type : mongoose.SchemaTypes.ObjectId,
            ref:'User',
            index:true,
            required:true
        },
        isActive : {
            type: Boolean,
            default:true,
        },
        nodes : {
            type : [nodeScheme],
            default : []
        },
        edges : {
            type: [edgeSchema],
            default : []
        },
        viewport : {
            x : {type:Number,default:0},
            y : {type:Number,default:0},
            zoom : {type:Number,default:1}
        }
    },
    {
        timestamps:true
    }
);

workflowSchema.set('toJSON',{
    transform(doc,ret)
    {
        delete ret.__v;
        delete ret.updatedAt;
        delete ret.isActive;
        delete ret.ownerId;
        delete ret.createdAt;
        return ret;
    }
})

const Workflow = mongoose.model('Workflow',workflowSchema);
export default Workflow;