import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DeviceFrame } from './components/DeviceFrame';
import { DEVICES, DEFAULT_URL } from './constants';
import { ViewState, Preset } from './types';
import { ExternalLink, Info, AlertTriangle } from 'lucide-react';

function App() {
  const [url, setUrl] = useState(DEFAULT_URL);
  const [activeUrl, setActiveUrl] = useState('');
  const [scale, setScale] = useState(1); // Default scale 100%
  const [refreshKey, setRefreshKey] = useState(0);
  const [visibleDevices, setVisibleDevices] = useState<ViewState>({
    mobile: true,
    tablet: true,
    desktop: true,
  });
  
  // State for customizable devices
  const [devices, setDevices] = useState(DEVICES);

  // Handle URL submission
  const handleGo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    let targetUrl = url;
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
      targetUrl = 'https://' + targetUrl;
    }
    setUrl(targetUrl); // Normalize input display
    setActiveUrl(targetUrl);
    setRefreshKey(prev => prev + 1);
  };

  const handleToggleDevice = (id: keyof ViewState) => {
    setVisibleDevices(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };
  
  const handleUpdateDevice = (id: string, preset: Preset) => {
    setDevices(prev => prev.map(dev => 
      dev.id === id 
        ? { 
            ...dev, 
            name: preset.name, 
            width: preset.width, 
            height: preset.height, 
            hasNotch: !!preset.hasNotch 
          } 
        : dev
    ));
  };

  // Adjust scale automatically on smaller screens initially if needed
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setScale(0.6);
    } else if (window.innerWidth < 1500) {
      setScale(0.8);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-zinc-100 flex flex-col font-sans selection:bg-indigo-500/30">
      
      <Header 
        url={url}
        onUrlChange={setUrl}
        onGo={handleGo}
        scale={scale}
        onScaleChange={setScale}
        visibleDevices={visibleDevices}
        onToggleDevice={handleToggleDevice}
        onRefresh={handleRefresh}
      />

      <main className="flex-1 overflow-hidden relative w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-background to-background">
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }} 
        />

        {/* Empty State */}
        {!activeUrl && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10 animate-fade-in">
            <div className="w-20 h-20 bg-zinc-800/50 rounded-full flex items-center justify-center mb-6 ring-1 ring-white/10">
                <AlertTriangle className="w-10 h-10 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent mb-3">
              Ready to Test
            </h2>
            <p className="text-zinc-400 max-w-md leading-relaxed">
              Enter a URL above to verify your responsive design across multiple device breakpoints simultaneously.
            </p>
          </div>
        )}

        {/* Viewport Area */}
        <div className="w-full h-full overflow-auto p-12 scroll-smooth">
          <div 
            className="flex flex-wrap items-start justify-center gap-16 transition-transform duration-300 origin-top pt-8 pb-32"
            style={{ transform: `scale(${scale})` }}
          >
            {devices.map((device) => {
              if (!visibleDevices[device.id as keyof ViewState]) return null;
              return (
                <DeviceFrame 
                  key={device.id} 
                  device={device} 
                  url={activeUrl} 
                  refreshKey={refreshKey}
                  onUpdateDevice={handleUpdateDevice}
                />
              );
            })}
          </div>
        </div>

        {/* Helper Toast */}
        {activeUrl && (
          <div className="absolute bottom-6 right-6 max-w-sm z-50 animate-fade-in hidden md:block">
            <div className="bg-zinc-900/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl shadow-black/50">
              <div className="flex gap-3">
                <div className="bg-indigo-500/20 p-2 rounded-lg h-fit text-indigo-400">
                    <Info size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-zinc-200 mb-1">Content not loading?</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                    Some major sites (Google, GitHub) block being embedded in iframes due to security policies (X-Frame-Options).
                  </p>
                  <a 
                    href={activeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                  >
                    Open in new tab <ExternalLink size={10} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;