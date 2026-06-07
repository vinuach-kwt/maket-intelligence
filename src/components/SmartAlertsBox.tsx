import React, { useState } from 'react';
import { Bell, Flame, Settings, CheckCircle2, AlertTriangle, MessageSquare, Send, BellOff } from 'lucide-react';
import { SmartAlert, AlertPriority } from '../types';

interface SmartAlertsBoxProps {
  alerts: SmartAlert[];
  onDismissAlert?: (id: string) => void;
}

export default function SmartAlertsBox({ alerts, onDismissAlert }: SmartAlertsBoxProps) {
  const [activeTab, setActiveTab] = useState<'feed' | 'triggers'>('feed');
  const [telegramId, setTelegramId] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [pushStatus, setPushStatus] = useState<'idle' | 'subscribed' | 'unsupported'>('idle');
  const [isSaved, setIsSaved] = useState(false);

  // Helper flags
  const getPriorityStyle = (priority: AlertPriority) => {
    switch (priority) {
      case 'Critical':
        return 'text-red-400 bg-red-950/40 border-red-900/60 font-black animate-pulse';
      case 'High':
        return 'text-orange-400 bg-orange-950/40 border-orange-900/60 font-bold';
      case 'Medium':
        return 'text-amber-400 bg-amber-950/40 border-amber-900/60';
      case 'Low':
        return 'text-zinc-400 bg-zinc-950 border-zinc-850';
    }
  };

  const handleSaveIntegration = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const triggerMockPush = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification('Market Intelligence AI', {
            body: 'Critical Push Alert Configured: DLF volume triggers 11.5x average breakout.',
            icon: '/favicon.ico'
          });
          setPushStatus('subscribed');
        } else {
          setPushStatus('unsupported');
        }
      });
    } else {
      setPushStatus('unsupported');
    }
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-xl p-4 flex-1 shadow-xl flex flex-col" id="smart-alerts-module">
      
      {/* Title & Navigation tabs */}
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-zinc-805/85">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-emerald-400 animate-bounce" />
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100">Smart Alerts & Integrations Engine</h2>
            <p className="text-[9px] text-zinc-500 font-mono">VWAP BREAKS • OI SPIKES • TELEGRAM LINK GATEWAY</p>
          </div>
        </div>
        <div className="flex gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-850">
          <button 
            onClick={() => setActiveTab('feed')} 
            className={`px-2.5 py-1 text-[9px] font-mono rounded tracking-wider uppercase leading-none transition-all ${activeTab === 'feed' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Triggers ({alerts.length})
          </button>
          <button 
            onClick={() => setActiveTab('triggers')} 
            className={`px-2 rounded text-[9px] uppercase font-mono tracking-wider leading-none transition-all ${activeTab === 'triggers' ? 'bg-zinc-850 text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Settings className="w-3.5 h-3.5 inline mr-1" />
            Hook setup
          </button>
        </div>
      </div>

      {activeTab === 'feed' ? (
        /* Alerts trigger feed */
        <div className="flex-1 flex flex-col gap-2.5 overflow-y-auto max-h-[300px] pr-1 scrollbar-thin">
          {alerts.length === 0 ? (
            <div className="text-center font-mono py-12 text-zinc-500 text-[11px] flex flex-col items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              All conditions normal. No outstanding alerts.
            </div>
          ) : (
            alerts.map((alert) => (
              <div 
                key={alert.id} 
                className="p-3 bg-zinc-950/80 border border-zinc-850 rounded-lg hover:border-zinc-800 transition-all flex justify-between items-start gap-4"
              >
                <div className="flex flex-col gap-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 text-[8px] font-mono uppercase tracking-wider rounded border ${getPriorityStyle(alert.priority)}`}>
                      {alert.priority}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-500">{alert.time}</span>
                    <span className="text-zinc-650 font-mono text-[9px]">•</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/30 px-1 py-0.2 rounded border border-emerald-950/40">{alert.type}</span>
                  </div>
                  <p className="text-xs font-semibold text-zinc-100 font-sans tracking-wide">
                    {alert.stock}: {alert.details}
                  </p>
                </div>

                <button 
                  onClick={() => onDismissAlert && onDismissAlert(alert.id)}
                  className="text-[9px] font-mono text-zinc-500 hover:text-zinc-300 hover:underline border border-dashed border-zinc-800 px-1.5 py-0.5 rounded cursor-pointer leading-none"
                >
                  Clear ACK
                </button>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Webhook Integration setups */
        <form onSubmit={handleSaveIntegration} className="flex-1 flex flex-col gap-3 font-mono text-[11px] text-zinc-300">
          
          <div className="bg-zinc-950/60 p-3 border border-zinc-850 rounded-lg flex flex-col gap-3">
            <h3 className="text-[10px] font-bold text-zinc-100 uppercase tracking-widest flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-sky-400" />
              Telegram Instant Notification Link
            </h3>
            <div className="flex flex-col gap-1">
              <label className="text-zinc-500 text-[9px] uppercase">Telegram Chat or Channel ID</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="@MarketIntelSignals" 
                  value={telegramId}
                  onChange={(e) => setTelegramId(e.target.value)}
                  className="flex-1 bg-zinc-900 border border-zinc-800 p-1.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
                />
                <button 
                  type="button" 
                  disabled={!telegramId}
                  onClick={() => alert(`Test signal ping queued for Telegram Chat: ${telegramId}`)}
                  className="bg-sky-600 hover:bg-sky-500 disabled:opacity-40 disabled:hover:bg-sky-600 text-[10px] font-bold uppercase py-1 px-3 text-white rounded font-mono"
                >
                  Ping test
                </button>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950/60 p-3 border border-zinc-850 rounded-lg flex flex-col gap-3">
            <h3 className="text-[10px] font-medium text-zinc-100 uppercase tracking-widest flex items-center gap-1.5">
              <Settings className="w-3.5 h-3.5 text-zinc-400" />
              Developer Webhook POST (REST URL)
            </h3>
            <div className="flex flex-col gap-1">
              <label className="text-zinc-500 text-[9px] uppercase">Destination API URL</label>
              <input 
                type="text" 
                placeholder="https://api.yourfirm.com/market-triggers" 
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 p-1.5 rounded text-zinc-200 outline-none focus:border-zinc-700"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-2 pt-1">
            <button
              type="button"
              onClick={triggerMockPush}
              className="flex-1 bg-zinc-950 text-zinc-300 border border-zinc-800 hover:bg-zinc-850 py-2 rounded font-bold uppercase text-[10px] flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {pushStatus === 'subscribed' ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Bell className="w-3.5 h-3.5" />}
              {pushStatus === 'subscribed' ? 'Push Granted' : 'Activate Web Push'}
            </button>
            <button
              type="submit"
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-zinc-950 py-2 rounded font-black uppercase text-[10px] flex items-center justify-center gap-1.5 transition-all text-white cursor-pointer"
            >
              Merge Integrations
            </button>
          </div>

          {isSaved && (
            <div className="text-center font-bold text-emerald-400 text-[10px] mt-1 flex items-center justify-center gap-1 bg-emerald-950/30 p-2 border border-emerald-900/40 rounded animate-fade-in">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Target hooks synchronized successfully.
            </div>
          )}

        </form>
      )}

    </div>
  );
}
