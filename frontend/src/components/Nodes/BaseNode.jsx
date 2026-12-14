import React from 'react';
import { Handle, Position } from '@xyflow/react';

const BaseNode = ({
  title,
  subtitle,
  icon,
  iconClass = 'bg-blue-50 text-blue-600',
  hasInput = false,
  hasOutput = false,
  activeInput = true,
  activeOutput = true,
  highlighted = false,
  highlightClass = 'border-rose-300/90',
  children,
}) => {
  return (
    <div
      className={`w-[216px] rounded-xl bg-white/95 border transition-colors duration-300 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)] ${
        highlighted ? highlightClass : 'border-slate-200/80'
      }`}
    >
      {hasInput && (
        <Handle
          type="target"
          position={Position.Left}
          isConnectable={false}
          style={{
            width: 8,
            height: 8,
            left: -4,
            background: activeInput ? '#2563eb' : '#ffffff',
            border: `1.5px solid ${activeInput ? '#ffffff' : '#cbd5e1'}`,
            boxShadow: activeInput ? '0 0 0 1px #2563eb' : 'none',
          }}
        />
      )}

      {hasOutput && (
        <Handle
          type="source"
          position={Position.Right}
          isConnectable={false}
          style={{
            width: 8,
            height: 8,
            right: -4,
            background: activeOutput ? '#2563eb' : '#ffffff',
            border: `1.5px solid ${activeOutput ? '#ffffff' : '#cbd5e1'}`,
            boxShadow: activeOutput ? '0 0 0 1px #2563eb' : 'none',
          }}
        />
      )}

      <div className="px-3.5 py-2.5 border-b border-slate-100 flex items-center gap-2.5">
        {icon && (
          <div
            className={`h-7 w-7 shrink-0 rounded-lg flex items-center justify-center ${iconClass}`}
          >
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <div className="text-[12.5px] font-semibold text-slate-900 leading-tight truncate">
            {title}
          </div>
          {subtitle && (
            <div className="text-[11px] text-slate-500 leading-tight mt-0.5 truncate">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {children && <div className="px-3.5 py-2.5 space-y-1.5">{children}</div>}
    </div>
  );
};

export default BaseNode;
