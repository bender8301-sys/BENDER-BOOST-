import { useState, useEffect, Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Smartphone, 
  Settings as SettingsIcon, 
  Signal, 
  Cpu, 
  Activity,
  X,
  Check,
  ShieldCheck,
  Gauge,
  Wifi,
  Trash2,
  Download,
  Terminal,
  ShieldAlert
} from 'lucide-react';

// --- Types ---
type View = 'dashboard' | 'boost' | 'apps' | 'ping' | 'settings';

interface AppProcess {
  id: string;
  name: string;
  ram: number;
  icon: string;
  isSystem?: boolean;
}

// --- Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [loadingText, setLoadingText] = useState('INITIALIZING ENGINE...');
  
  useEffect(() => {
    const sequence = [
      { text: 'BYPASSING LATENCY...', delay: 800 },
      { text: 'UNLOCKING CPU CORES...', delay: 1500 },
      { text: 'RAM CLEANER ACTIVE...', delay: 2200 },
      { text: 'BENDER BOOST READY', delay: 2800 },
    ];

    sequence.forEach((item) => {
      setTimeout(() => setLoadingText(item.text), item.delay);
    });

    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:20px_20px]" />
      
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className="w-32 h-32 bg-orange-500 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(249,115,22,0.6)] border-4 border-orange-400/50">
          <Zap className="text-white fill-white" size={64} />
        </div>
        
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 border-2 border-orange-500 rounded-2xl -m-2"
        />
        <motion.div 
          animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className="absolute inset-0 border border-orange-500/50 rounded-2xl -m-4"
        />
      </motion.div>

      <div className="mt-12 space-y-4 text-center z-10">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-black text-white tracking-widest italic"
        >
          BENDER <span className="text-orange-500">BOOST</span>
        </motion.h1>
        
        <div className="flex flex-col items-center gap-2">
          <motion.div 
            key={loadingText}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-mono text-orange-500 font-bold tracking-[0.4em] uppercase"
          >
            {loadingText}
          </motion.div>
          <div className="w-48 h-1 bg-zinc-900 rounded-full overflow-hidden">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-1/2 h-full bg-orange-500 shadow-[0_0_10px_#f97316]"
            />
          </div>
        </div>
      </div>

      <motion.div
        animate={{ opacity: [0, 0.05, 0, 0.1, 0] }}
        transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
        className="absolute inset-0 bg-white pointer-events-none"
      />
    </div>
  );
};

const Header = () => (
  <header className="p-6 flex items-center justify-between border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.5)]">
        <Zap className="text-white fill-white" size={24} />
      </div>
      <div>
        <h1 className="text-xl font-black tracking-tighter text-white">BENDER BOOST</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-orange-500 font-bold">FF Optimizer v1.0</p>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-end">
        <span className="text-[10px] text-zinc-500 uppercase font-bold">Status</span>
        <span className="text-xs text-green-500 flex items-center gap-1 font-bold">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          PROTECTED
        </span>
      </div>
    </div>
  </header>
);

const StatCard = ({ label, value, unit, icon: Icon, color }: { label: string, value: string | number, unit: string, icon: any, color: string }) => (
  <div className="bg-zinc-900/50 border border-white/5 p-4 rounded-2xl relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-24 h-24 blur-[50px] opacity-10 transition-opacity group-hover:opacity-20 ${color}`} />
    <div className="flex items-start justify-between mb-2">
      <div className={`p-2 rounded-lg bg-zinc-800 ${color.replace('bg-', 'text-')}`}>
        <Icon size={18} />
      </div>
      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{label}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-black text-white tracking-tighter">{value}</span>
      <span className="text-xs font-bold text-zinc-500 uppercase">{unit}</span>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({ fps: 60, ping: 24, ram: 4.2 });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        fps: Math.floor(58 + Math.random() * 4),
        ping: Math.floor(18 + Math.random() * 12),
        ram: Number((4.1 + Math.random() * 0.3).toFixed(1))
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 space-y-6">
      <section className="grid grid-cols-2 gap-4">
        <StatCard label="Live FPS" value={stats.fps} unit="fps" icon={Activity} color="bg-green-500" />
        <StatCard label="Network" value={stats.ping} unit="ms" icon={Signal} color="bg-blue-500" />
        <StatCard label="Memory" value={stats.ram} unit="gb" icon={Cpu} color="bg-purple-500" />
        <StatCard label="Battery" value="98" unit="%" icon={Smartphone} color="bg-orange-500" />
      </section>

      <section className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
          <ShieldCheck className="text-orange-500" size={18} />
          Current Protection
        </h3>
        <div className="space-y-3">
          {[
            { label: 'Background Freeze', active: true },
            { label: 'Network Multiplier', active: true },
            { label: 'RAM Purge', active: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-zinc-800/50 rounded-xl border border-white/5">
              <span className="text-sm text-zinc-300">{item.label}</span>
              {item.active ? (
                <div className="bg-green-500/10 text-green-500 p-1 rounded-md">
                  <Check size={14} />
                </div>
              ) : (
                <div className="bg-zinc-700 text-zinc-500 p-1 rounded-md">
                  <X size={14} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Booster = ({ onBoostComplete }: { onBoostComplete: () => void }) => {
  const [isBoosting, setIsBoosting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');

  const runBoost = () => {
    setIsBoosting(true);
    setProgress(0);
    const steps = [
      'Scanning processes...',
      'Deep cleaning RAM...',
      'Optimizing Network packets...',
      'Calibrating CPU priority...',
      'BENDER BOOST ACTIVE!'
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setStatus(steps[i]);
        setProgress((prev) => Math.min(prev + 20, 100));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsBoosting(false);
          setStatus('');
          onBoostComplete(); // Notify parent to clear apps
        }, 1500);
      }
    }, 800);
  };

  return (
    <div className="p-6 h-[calc(100vh-200px)] flex flex-col items-center justify-center gap-12">
      <div className="relative">
        <motion.div 
          animate={isBoosting ? { rotate: 360 } : {}}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-64 h-64 rounded-full border-4 border-dashed border-orange-500/30 flex items-center justify-center"
        >
          <div className="w-56 h-56 rounded-full border border-white/10 flex items-center justify-center bg-zinc-900 shadow-[0_0_50px_rgba(249,115,22,0.1)]">
            <button 
              onClick={runBoost}
              disabled={isBoosting}
              className={`w-48 h-48 rounded-full flex flex-col items-center justify-center gap-2 transition-all duration-500 ${
                isBoosting 
                ? 'bg-orange-500 shadow-[0_0_80px_rgba(249,115,22,0.8)] scale-95' 
                : 'bg-zinc-800 hover:bg-zinc-700 shadow-xl border border-white/10 group'
              }`}
            >
              <Zap className={`${isBoosting ? 'text-white' : 'text-orange-500 group-hover:scale-110 transition-transform'}`} size={64} fill={isBoosting ? "white" : "none"} />
              <span className={`text-xl font-black tracking-tighter ${isBoosting ? 'text-white' : 'text-zinc-400 uppercase text-xs tracking-widest'}`}>
                {isBoosting ? `${progress}%` : 'OPTIMIZE'}
              </span>
            </button>
          </div>
        </motion.div>
        
        {/* Animated Particles when boosting */}
        {isBoosting && (
          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1.5], x: [0, (i % 2 === 0 ? 150 : -150)], y: [0, (i < 4 ? 150 : -150)] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                className="absolute top-1/2 left-1/2 w-2 h-2 bg-orange-500 rounded-full"
              />
            ))}
          </div>
        )}
      </div>

      <div className="text-center space-y-2 h-12">
        <AnimatePresence mode="wait">
          <motion.p
            key={status}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-sm font-bold text-orange-500 uppercase tracking-[0.3em]"
          >
            {status}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-sm">
        <div className="text-center flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400">
            <Cpu size={24} />
          </div>
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">CPU Boost</span>
        </div>
        <div className="text-center flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400">
            <Gauge size={24} />
          </div>
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">FPS Guard</span>
        </div>
        <div className="text-center flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400">
            <Wifi size={24} />
          </div>
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Ping Fixer</span>
        </div>
      </div>
    </div>
  );
};

const AppManager = ({ apps, setApps }: { apps: AppProcess[], setApps: Dispatch<SetStateAction<AppProcess[]>> }) => {
  const killApp = (id: string) => {
    setApps(apps.filter(app => app.id !== id));
  };

  const killAll = () => {
    setApps([]);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white font-black tracking-tight text-xl">APP MANAGER</h2>
          <p className="text-xs text-zinc-500">{apps.length} background processes active</p>
        </div>
        <button 
          onClick={killAll}
          className="bg-red-500/10 text-red-500 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest border border-red-500/20 active:scale-95 transition-all"
        >
          Kill All
        </button>
      </div>

      <div className="space-y-3">
        {apps.length > 0 ? apps.map((app) => (
          <motion.div 
            layout
            key={app.id} 
            className="bg-zinc-900/50 border border-white/5 p-4 rounded-2xl flex items-center gap-4 group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-2xl">
              {app.icon}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-white">{app.name}</h4>
              <p className="text-xs text-zinc-500 font-mono">{app.ram} MB Consumed</p>
            </div>
            <button 
              onClick={() => killApp(app.id)}
              className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-colors"
            >
              <X size={18} />
            </button>
          </motion.div>
        )) : (
          <div className="h-64 flex flex-col items-center justify-center text-zinc-500 space-y-4">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center">
              <Check className="text-green-500" size={32} />
            </div>
            <p className="text-center font-bold uppercase tracking-widest text-xs">System Purged<br/>100% RAM Available</p>
          </div>
        )}
      </div>
    </div>
  );
};

const PingFixer = () => {
  const [isFixing, setIsFixing] = useState(false);
  const [selectedDNS, setSelectedDNS] = useState('Google');

  return (
    <div className="p-6 space-y-6">
      <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-3xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500 rounded-lg text-white">
            <Signal size={20} />
          </div>
          <h3 className="text-lg font-black text-white tracking-tight uppercase">Network Guard</h3>
        </div>
        <p className="text-xs text-zinc-400">Routes game packets through optimized low-latency servers to reduce ping in Free Fire.</p>
        
        <div className="grid grid-cols-2 gap-3">
          {['Google', 'Cloudflare', 'NextDNS', 'HyperNet'].map((dns) => (
            <button 
              key={dns}
              onClick={() => setSelectedDNS(dns)}
              className={`p-4 rounded-2xl border text-sm font-bold transition-all ${
                selectedDNS === dns 
                ? 'bg-blue-500 text-white border-blue-400' 
                : 'bg-zinc-900 text-zinc-400 border-white/5'
              }`}
            >
              {dns}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setIsFixing(true)}
          disabled={isFixing}
          className="w-full bg-blue-500 py-4 rounded-2xl font-black text-white uppercase tracking-widest shadow-[0_4px_15px_rgba(59,130,246,0.4)] active:scale-95 transition-all"
        >
          {isFixing ? 'Optimizing Packets...' : 'APPLY HYPER-NETWORK'}
        </button>
      </div>

      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Network Stats</h4>
        <div className="bg-zinc-900 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Jitter</span>
          <span className="text-sm font-mono text-green-500">2.4 ms</span>
        </div>
        <div className="bg-zinc-900 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Packet Loss</span>
          <span className="text-sm font-mono text-white">0.0 %</span>
        </div>
        <div className="bg-zinc-900 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">ISP Latency</span>
          <span className="text-sm font-mono text-blue-500">14 ms</span>
        </div>
      </div>
    </div>
  );
};

const Settings = () => {
  const [downloading, setDownloading] = useState<'mobile' | 'desktop' | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const startDownload = (type: 'mobile' | 'desktop') => {
    setDownloading(type);
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloading(null);
            alert(`BENDER BOOST ${type === 'mobile' ? 'APK' : 'EXE'} Packaged! Check your downloads folder (Simulated)`);
          }, 500);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  return (
    <div className="p-6 space-y-8">
      {/* App Download Section */}
      <div className="bg-gradient-to-br from-zinc-900 to-black border border-orange-500/20 p-6 rounded-3xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Download size={80} className="text-orange-500" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-orange-500" size={18} />
            <h3 className="text-sm font-black text-white uppercase tracking-widest">Premium Access</h3>
          </div>
          <div>
            <h4 className="text-xl font-black text-white leading-tight uppercase underline decoration-orange-500 decoration-2 underline-offset-4">Get the Full App</h4>
            <p className="text-xs text-zinc-500 mt-1">Unlock Kernel-Level optimization for all platforms.</p>
          </div>
          
          {downloading ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] font-bold text-orange-500 uppercase">
                <span>Encrypting {downloading === 'mobile' ? 'APK' : 'EXE'}...</span>
                <span>{downloadProgress}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${downloadProgress}%` }}
                  className="h-full bg-orange-500"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => startDownload('mobile')}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all flex items-center justify-center gap-3"
              >
                <Smartphone size={18} />
                Download APK (Mobile)
              </button>
              <button 
                onClick={() => startDownload('desktop')}
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-3 px-4 rounded-xl font-black uppercase tracking-widest text-xs border border-white/5 transition-all flex items-center justify-center gap-3"
              >
                <Cpu size={18} />
                Download EXE (Desktop)
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Game Profiles</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-orange-500 p-6 rounded-3xl border border-orange-400 flex flex-col gap-4">
            <Zap className="text-white" size={24} fill="white" />
            <span className="text-white font-black text-lg leading-tight uppercase">Performance<br/>Mode</span>
          </div>
          <div className="bg-zinc-900 p-6 rounded-3xl border border-white/5 flex flex-col gap-4">
            <ShieldCheck className="text-zinc-600" size={24} />
            <span className="text-zinc-500 font-black text-lg leading-tight uppercase">Battery<br/>Saver</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em]">Advanced Tweaks</h3>
        <div className="space-y-4">
          {[
            { label: 'Auto Boost on Game Launch', active: true },
            { label: 'Deep CPU Unlocking', active: false },
            { label: 'Network Isolation', active: true },
            { label: 'Disable System Notifications', active: true },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-sm text-zinc-300 font-medium">{item.label}</span>
              <div className={`w-12 h-6 rounded-full transition-colors relative ${item.active ? 'bg-orange-500' : 'bg-zinc-800'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.active ? 'left-7' : 'left-1'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4">
        <button className="w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-500 py-3 rounded-2xl border border-red-500/20 font-bold uppercase text-[10px] tracking-widest">
          <Trash2 size={14} />
          Reset All Optimization Data
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [showSplash, setShowSplash] = useState(true);
  const [apps, setApps] = useState<AppProcess[]>([
    { id: '1', name: 'Social Connect', ram: 450, icon: '🌐' },
    { id: '2', name: 'Cloud Sync', ram: 280, icon: '☁️' },
    { id: '3', name: 'Ad Engine', ram: 120, icon: '💰' },
    { id: '4', name: 'Location Svc', ram: 85, icon: '📍' },
    { id: '5', name: 'Update Assistant', ram: 210, icon: '⚙️' },
  ]);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  const navItems = [
    { id: 'dashboard' as View, icon: Activity, label: 'Dash' },
    { id: 'boost' as View, icon: Zap, label: 'Boost' },
    { id: 'apps' as View, icon: Smartphone, label: 'Apps' },
    { id: 'ping' as View, icon: Signal, label: 'Ping' },
    { id: 'settings' as View, icon: SettingsIcon, label: 'Config' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-400 font-sans selection:bg-orange-500 selection:text-white pb-24">
      <Header />
      
      <main className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'boost' && <Booster onBoostComplete={() => setApps([])} />}
            {currentView === 'apps' && <AppManager apps={apps} setApps={setApps} />}
            {currentView === 'ping' && <PingFixer />}
            {currentView === 'settings' && <Settings />}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 p-4 border-t border-white/5 bg-black/80 backdrop-blur-xl z-50">
        <div className="max-w-md mx-auto flex items-center justify-between px-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex flex-col items-center gap-1.5 transition-all outline-none ${
                currentView === item.id 
                ? 'text-orange-500 scale-110' 
                : 'text-zinc-600 hover:text-zinc-400'
              }`}
            >
              <div className={`p-2 rounded-xl transition-all ${currentView === item.id ? 'bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.2)]' : ''}`}>
                <item.icon size={22} fill={currentView === item.id ? "currentColor" : "none"} strokeWidth={currentView === item.id ? 2.5 : 2} />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
