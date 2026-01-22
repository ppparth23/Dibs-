
import React from 'react';
import { Identity } from '../types';

interface SidebarProps {
  identities: Identity[];
  activeIdentityId: string | null;
  onSelectIdentity: (id: string) => void;
  onNewIdentity: () => void;
  onClearMemories: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  identities, 
  activeIdentityId, 
  onSelectIdentity, 
  onNewIdentity,
  onClearMemories 
}) => {
  return (
    <div className="w-72 h-full glass border-r border-gray-200/50 flex flex-col p-6 z-20">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white font-bold text-xs tracking-tighter">
          DIBS
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-gray-800">Your Reflection</h1>
      </div>

      <nav className="flex-1 space-y-8 overflow-y-auto scroll-hide">
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4 px-2">Identities</h2>
          <div className="space-y-1">
            {identities.map((identity) => (
              <button
                key={identity.id}
                onClick={() => onSelectIdentity(identity.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                  activeIdentityId === identity.id 
                    ? 'bg-gray-100/80 text-gray-900 font-medium shadow-sm' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <span className="truncate">{identity.name}</span>
                {activeIdentityId === identity.id && (
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                )}
              </button>
            ))}
            <button
              onClick={onNewIdentity}
              className="w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 text-blue-600 hover:bg-blue-50/50 flex items-center gap-2 mt-2 font-medium"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              New Identity
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4 px-2">System</h2>
          <div className="space-y-1">
            <button 
              onClick={onClearMemories}
              className="w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 text-gray-500 hover:bg-red-50 hover:text-red-600 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
              Wipe Current Data
            </button>
          </div>
        </div>
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-100 flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
          <img src="https://picsum.photos/seed/dibs-user/200" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900">Guest User</p>
          <p className="text-xs text-gray-500">Free Tier</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
