import React from 'react';
import { Handle, Position } from '@xyflow/react';

const BaseNode = ({
  title,
  subtitle,
  icon,
  iconClass = 'bg-blue-50 text-blue-600 border-blue-100',
  statusDotClass = 'bg-emerald-500',
  hasInput = false,
  hasOutput = false,
  activeInput = true,
  activeOutput = true,
  highlighted = false,
  highlightClass = 'border-amber-300 ring-2 ring-amber-100',
  children,
}) => {
  return (
    <div
      className={`w-[218px] rounded-xl bg-white border transition-colors duration-300 shadow-[0_6px_20px_-6px_rgba(15,23,42,0.08)] ${
        highlighted ? highlightClass : 'border-slate-200/90'
      }`}
    >
      {hasInput && (
        <Handle
          type="target"
          position={Position.Left}
          isConnectable={false}
          style={{
            width: 9,
            height: 9,
            left: -5,
            background: activeInput ? '#2563eb' : '#ffffff',
            border: `2px solid ${activeInput ? '#ffffff' : '#cbd5e1'}`,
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
            width: 9,
            height: 9,
            right: -5,
            background: activeOutput ? '#2563eb' : '#ffffff',
            border: `2px solid ${activeOutput ? '#ffffff' : '#cbd5e1'}`,
            boxShadow: activeOutput ? '0 0 0 1px #2563eb' : 'none',
          }}
        />
      )}

      <div className="px-3.5 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          {icon && (
            <div
              className={`h-7 w-7 shrink-0 rounded-lg border flex items-center justify-center ${iconClass}`}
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
        <span className={`h-2 w-2 shrink-0 rounded-full ${statusDotClass}`} />
      </div>

      {children && <div className="px-3.5 py-2.5 space-y-2">{children}</div>}
    </div>
  );
};

export default BaseNode;
