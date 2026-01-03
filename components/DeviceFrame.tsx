import React from 'react';
import { Device, Preset } from '../types';
import { DEVICE_PRESETS } from '../constants';
import { ChevronDown } from 'lucide-react';

interface DeviceFrameProps {
  device: Device;
  url: string;
  refreshKey: number;
  onUpdateDevice: (id: string, preset: Preset) => void;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ device, url, refreshKey, onUpdateDevice }) => {
  const { width, height, type, name, icon: Icon, hasNotch } = device;

  // Frame styles based on device type
  const getFrameStyles = () => {
    switch (type) {
      case 'mobile':
        return {
          wrapper: "p-3 bg-zinc-900 rounded-[3rem] border-[6px] border-zinc-800 shadow-2xl relative",
          inner: "bg-white overflow-hidden rounded-[2rem] relative",
        };
      case 'tablet':
        return {
          wrapper: "p-4 bg-zinc-900 rounded-[2rem] border-[6px] border-zinc-800 shadow-2xl",
          inner: "bg-white overflow-hidden rounded-xl",
        };
      case 'desktop':
      default:
        return {
          wrapper: "pt-0 bg-zinc-900 rounded-lg border border-zinc-700 shadow-2xl overflow-hidden flex flex-col",
          inner: "bg-white w-full h-full",
        };
    }
  };

  const styles = getFrameStyles();
  const frameWidth = type === 'mobile' ? width + 24 : type === 'tablet' ? width + 32 : width;
  const frameHeight = type === 'mobile' ? height + 24 : type === 'tablet' ? height + 32 : height + 40; // +40 for desktop header

  const presets = DEVICE_PRESETS[type] || [];

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedName = e.target.value;
    const preset = presets.find(p => p.name === selectedName);
    if (preset) {
        onUpdateDevice(device.id, preset);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 animate-slide-up group">
      
      {/* Device Header with Selector */}
      <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium px-4 py-1.5 rounded-full bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm hover:border-indigo-500/30 transition-all shadow-sm hover:shadow-md relative z-10">
        <Icon size={14} className="text-indigo-400 shrink-0" />
        
        <div className="relative group/select flex items-center min-w-[80px]">
             <select 
                className="appearance-none bg-transparent border-none text-zinc-200 font-semibold text-sm focus:ring-0 cursor-pointer pr-7 py-0 outline-none w-full hover:text-indigo-300 transition-colors"
                value={name}
                onChange={handlePresetChange}
                aria-label={`Select ${type} preset`}
            >
                {presets.map(p => (
                    <option key={p.name} value={p.name} className="bg-zinc-800 text-zinc-300">
                        {p.name}
                    </option>
                ))}
            </select>
            <ChevronDown size={12} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500 group-hover/select:text-indigo-400 transition-colors" />
        </div>

        <div className="h-3 w-px bg-zinc-700 mx-1 shrink-0"></div>
        
        <span className="text-zinc-500 text-xs font-mono whitespace-nowrap">
            {width} <span className="text-zinc-600">x</span> {height}
        </span>
      </div>

      <div 
        className={`${styles.wrapper} transition-all duration-500 ease-in-out hover:shadow-indigo-500/10 hover:border-zinc-700`}
        style={{ width: type === 'desktop' ? width : frameWidth, height: frameHeight }}
      >
        {type === 'mobile' && hasNotch && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-zinc-800 rounded-b-xl z-20 pointer-events-none shadow-sm" />
        )}
        
        {type === 'desktop' && (
           <div className="h-10 bg-zinc-900 flex items-center px-4 gap-2 border-b border-zinc-800 w-full shrink-0">
             <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500/80" />
               <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
               <div className="w-3 h-3 rounded-full bg-green-500/80" />
             </div>
             <div className="flex-1 mx-4">
                <div className="w-full h-6 bg-zinc-800 rounded-md flex items-center px-3 text-[10px] text-zinc-500 font-mono truncate">
                    {url || 'about:blank'}
                </div>
             </div>
           </div>
        )}

        <div className={`relative w-full h-full ${styles.inner}`}>
           <iframe
            src={url}
            key={`${device.id}-${refreshKey}`}
            className="w-full h-full border-none bg-white"
            title={`${name} View`}
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};