
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Onboarding from './components/Onboarding';
import ChatInterface from './components/ChatInterface';
import { AppState, Identity, OnboardingData, Message } from './types';
import { generateDibsResponse, extractMemories } from './geminiService';

const STORAGE_KEY = 'dibs_reflection_app_state';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      identities: [],
      activeIdentityId: null
    };
  });

  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const activeIdentity = state.identities.find(i => i.id === state.activeIdentityId);

  const handleCreateIdentity = useCallback(() => {
    const id = Math.random().toString(36).substring(7);
    const newIdentity: Identity = {
      id,
      name: `Identity ${state.identities.length + 1}`,
      messages: [],
      memory: { events: [], plans: [], goals: [], emotionalPatterns: [] },
      createdAt: Date.now()
    };

    setState(prev => ({
      ...prev,
      identities: [...prev.identities, newIdentity],
      activeIdentityId: id
    }));
  }, [state.identities.length]);

  const handleOnboardingComplete = (data: OnboardingData) => {
    setState(prev => ({
      ...prev,
      identities: prev.identities.map(i => 
        i.id === prev.activeIdentityId ? { ...i, onboardingData: data } : i
      )
    }));
  };

  const handleSendMessage = async (text: string) => {
    if (!activeIdentity) return;

    const userMsg: Message = { role: 'user', text, timestamp: Date.now() };
    
    // Optimistic update
    const updatedMessages = [...activeIdentity.messages, userMsg];
    setState(prev => ({
      ...prev,
      identities: prev.identities.map(i => 
        i.id === prev.activeIdentityId ? { ...i, messages: updatedMessages } : i
      )
    }));

    setIsGenerating(true);
    try {
      const responseText = await generateDibsResponse(activeIdentity, text);
      const assistantMsg: Message = { role: 'model', text: responseText, timestamp: Date.now() };
      
      const newMessages = [...updatedMessages, assistantMsg];
      
      // Memory Extraction (async, background)
      const latestExchange = `User: ${text}\nDIBS: ${responseText}`;
      const newMemories = await extractMemories(activeIdentity, latestExchange);

      setState(prev => ({
        ...prev,
        identities: prev.identities.map(i => 
          i.id === prev.activeIdentityId ? { 
            ...i, 
            messages: newMessages,
            memory: {
              ...i.memory,
              goals: Array.from(new Set([...i.memory.goals, ...(newMemories.goals || [])])),
              plans: Array.from(new Set([...i.memory.plans, ...(newMemories.plans || [])])),
              emotionalPatterns: Array.from(new Set([...i.memory.emotionalPatterns, ...(newMemories.patterns || [])]))
            }
          } : i
        )
      }));
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClearData = () => {
    if (confirm("Are you sure you want to wipe this identity?")) {
      setState(prev => ({
        ...prev,
        identities: prev.identities.filter(i => i.id !== prev.activeIdentityId),
        activeIdentityId: null
      }));
    }
  };

  return (
    <div className="flex h-screen w-screen apple-gradient overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-200/20 blur-[100px] rounded-full animate-float" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-purple-200/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }} />

      <Sidebar 
        identities={state.identities} 
        activeIdentityId={state.activeIdentityId}
        onSelectIdentity={(id) => setState(prev => ({ ...prev, activeIdentityId: id }))}
        onNewIdentity={handleCreateIdentity}
        onClearMemories={handleClearData}
      />

      <main className="flex-1 relative h-full flex flex-col z-10">
        {!activeIdentity ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6 text-center">
            <div className="w-24 h-24 bg-black rounded-[2rem] flex items-center justify-center text-white shadow-2xl animate-float">
              <span className="text-3xl font-bold tracking-tighter">D</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Welcome to DIBS</h1>
              <p className="text-gray-500 text-xl max-w-md mx-auto leading-relaxed">
                Your deeply personal AI companion designed to reflect your own mind.
              </p>
            </div>
            <button 
              onClick={handleCreateIdentity}
              className="px-10 py-4 bg-black text-white rounded-full text-lg font-semibold shadow-xl hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all"
            >
              Start Your Reflection
            </button>
          </div>
        ) : !activeIdentity.onboardingData ? (
          <Onboarding onComplete={handleOnboardingComplete} />
        ) : (
          <ChatInterface 
            identity={activeIdentity} 
            onSendMessage={handleSendMessage}
            isGenerating={isGenerating}
          />
        )}
      </main>
    </div>
  );
};

export default App;
