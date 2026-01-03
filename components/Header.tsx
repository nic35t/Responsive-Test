import React, { useState } from 'react';
import { MonitorSmartphone, RotateCcw, Smartphone, Tablet, Play, Link as LinkIcon, ZoomIn, ZoomOut } from 'lucide-react';
import { DEVICES } from '../constants';
import { ViewState } from '../types';

interface HeaderProps {
  url: string;
  onUrlChange: (url: string) => void;
  onGo: (e: React.FormEvent) => void;
  scale: number;
  onScaleChange: (scale: number) => void;
  visibleDevices: ViewState;
  onToggleDevice: (id: keyof ViewState) => void;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  url,
  onUrlChange,
  onGo,
  scale,
  onScaleChange,
  visibleDevices,
  onToggleDevice,
  onRefresh
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div className="max-w-[1920px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
        
        {/* Logo Area */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <MonitorSmartphone className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent hidden md:block">
            ResponsiveTester
          </span>
        </div>

        {/* Search Bar */}
        <form onSubmit={onGo} className="flex-1 max-w-2xl relative group">
          <div className={`absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur opacity-0 transition-opacity duration-300 ${isFocused ? 'opacity-100' : 'group-hover:opacity-50'}`} />
          <div className="relative flex items-center bg-surfaceHighlight border border-white/5 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all">
            <div className="pl-3 text-zinc-400">
                <LinkIcon size={16} />
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => onUrlChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Enter URL to test (e.g., localhost:3000)"
              className="w-full bg-transparent border-none text-zinc-200 placeholder-zinc-500 focus:ring-0 px-3 py-2 text-sm"
            />
            <button 
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 m-1 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
            >
              <Play size={10} fill="currentColor" /> Go
            </button>
          </div>
        </form>

        {/* Controls */}
        <div className="flex items-center gap-4 shrink-0">
          
          {/* Device Toggles */}
          <div className="hidden md:flex items-center bg-surfaceHighlight p-1 rounded-lg border border-white/5">
            {DEVICES.map((device) => {
              const Icon = device.icon;
              const isActive = visibleDevices[device.id as keyof ViewState];
              return (
                <button
                  key={device.id}
                  onClick={() => onToggleDevice(device.id as keyof ViewState)}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    isActive 
                      ? 'bg-zinc-700 text-indigo-400 shadow-sm' 
                      : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                  }`}
                  title={`Toggle ${device.name}`}
                >
                  <Icon size={18} />
                </button>
              );
            })}
          </div>

          <div className="w-px h-6 bg-white/10 hidden md:block" />

          {/* Zoom Controls */}
          <div className="flex items-center gap-2 bg-surfaceHighlight px-3 py-1.5 rounded-lg border border-white/5">
             <ZoomOut size={14} className="text-zinc-500" />
             <input
              type="range"
              min="0.2"
              max="1.5"
              step="0.1"
              value={scale}
              onChange={(e) => onScaleChange(parseFloat(e.target.value))}
              className="w-20 accent-indigo-500 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
             />
             <ZoomIn size={14} className="text-zinc-500" />
             <span className="text-xs font-mono w-8 text-right text-zinc-400">
               {Math.round(scale * 100)}%
             </span>
          </div>

          <button
            onClick={onRefresh}
            className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Refresh All"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};