import React, { useState } from 'react';
import { GraduationCap, LayoutDashboard, FileSpreadsheet, MessageSquare, Image, Settings, LogOut, Menu, Wallet, Copyright } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { AdministratorApp } from '@/components/apps/AdministratorApp';
import { AssessmentReportApp } from '@/components/apps/AssessmentReportApp';
import { InfoCornerApp } from '@/components/apps/InfoCornerApp';
import { EventsApp } from '@/components/apps/EventsApp';
import { PaymentModal } from '@/components/apps/PaymentModal';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type ActiveApp = 'admin' | 'assessment' | 'info' | 'events' | 'settings';

export const Dashboard: React.FC = () => {
  const { user, logout, schoolCode } = useAuth();
  const [activeApp, setActiveApp] = useState<ActiveApp>('info');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const isAdmin = user?.role === 'admin' || user?.role === 'staff' || user?.role === 'super-admin';

  const menuItems = [
    { id: 'admin', name: 'Administrator', icon: LayoutDashboard, hidden: !isAdmin },
    { id: 'assessment', name: 'Assessment Report', icon: FileSpreadsheet, hidden: false },
    { id: 'info', name: 'Info Corner', icon: MessageSquare, hidden: false },
    { id: 'events', name: 'Events Gallery', icon: Image, hidden: false },
    { id: 'settings', name: 'Settings', icon: Settings, hidden: false },
  ];

  const handleSettingsClick = () => {
    if (user?.role !== 'super-admin') {
      toast.error('Only the developer can modify app settings');
      return;
    }
    setActiveApp('settings');
  };

  const renderApp = () => {
    switch (activeApp) {
      case 'admin': return <AdministratorApp />;
      case 'assessment': return <AssessmentReportApp />;
      case 'info': return <InfoCornerApp />;
      case 'events': return <EventsApp />;
      case 'settings': return <div className="p-10 text-center text-slate-400 font-mono">LOCKED BY SYSTEM ADMINISTRATOR</div>;
      default: return <InfoCornerApp />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center gap-3 border-b border-slate-800">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">K-SCOPE</span>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.filter(item => !item.hidden).map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'settings') handleSettingsClick();
                  else setActiveApp(item.id as ActiveApp);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeApp === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800 space-y-4">
            <div className="px-4 py-2 bg-slate-800/50 rounded-lg">
               <div className="flex items-center gap-2 mb-1">
                 <Copyright className="w-3 h-3 text-slate-500" />
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Copyright</span>
               </div>
               <p className="text-[10px] text-slate-400">© {new Date().getFullYear()} K-SCOPE</p>
               <p className="text-[8px] text-slate-500 leading-tight">All rights reserved.</p>
            </div>

            <div className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full bg-transparent border-slate-700 text-emerald-400 hover:bg-emerald-950 hover:text-emerald-300 border-dashed"
                onClick={() => setIsPaymentOpen(true)}
              >
                <Wallet className="w-4 h-4 mr-2" /> Pay Subscription
              </Button>
              <button 
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-600">
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-slate-900 lg:hidden">K-SCOPE</h1>
            <div className="hidden lg:block">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">School Access Code</span>
              <p className="font-mono text-blue-600 font-bold">{schoolCode}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-none">{user?.name}</p>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{user?.role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600 border-2 border-white shadow-sm">
              {user?.name?.[0]}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50 flex flex-col">
          <div className="flex-1">
            {renderApp()}
          </div>
          <footer className="py-4 px-8 border-t border-slate-200 bg-white shrink-0">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
              <p className="text-[11px] text-slate-500 font-medium">
                © {new Date().getFullYear()} K-SCOPE School Management System. All rights reserved.
              </p>
              <p className="text-[10px] text-slate-400 italic">
                Unauthorized reproduction or copying is strictly prohibited.
              </p>
            </div>
          </footer>
        </main>
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      <PaymentModal isOpen={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} />
    </div>
  );
};