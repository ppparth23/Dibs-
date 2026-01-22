
import React, { useState } from 'react';
import { OnboardingData } from '../types';

interface OnboardingProps {
  onComplete: (data: OnboardingData) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<OnboardingData>>({});

  const questions = [
    {
      id: 'thinkingStyle',
      text: "How do you usually think when you’re alone?",
      options: ['Overthinking', 'Calm', 'Logical', 'Emotional', 'Creative', 'Mixed']
    },
    {
      id: 'reactionToFailure',
      text: "When something goes wrong, what do you do first?",
      options: ['Analyze', 'Feel', 'Avoid', 'Fix immediately', 'Talk to someone']
    },
    {
      id: 'friendType',
      text: "What kind of friend do you need most?",
      options: ['Listener', 'Motivator', 'Truth-teller', 'Silent supporter']
    },
    {
      id: 'communicationTone',
      text: "How do you want me to talk to you?",
      options: ['Soft', 'Direct', 'Playful', 'Minimal', 'Deep']
    },
    {
      id: 'internalThought',
      text: "What’s something you rarely say out loud but think often?",
      isFreeText: true
    },
    {
      id: 'understoodTrigger',
      text: "What makes you feel understood?",
      isFreeText: true
    },
    {
      id: 'honestyVsComfort',
      text: "Do you prefer honesty or comfort when the truth hurts?",
      options: ['Honesty', 'Comfort', 'Both']
    }
  ];

  const handleNext = (value: string) => {
    const currentQuestion = questions[step];
    const newData = { ...data, [currentQuestion.id]: value };
    setData(newData);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(newData as OnboardingData);
    }
  };

  const currentQ = questions[step];

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-white/30">
      <div className="max-w-xl w-full glass p-10 rounded-[40px] shadow-2xl space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="space-y-2">
          <p className="text-blue-600 text-sm font-semibold tracking-widest uppercase">Question {step + 1} of {questions.length}</p>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight leading-tight">{currentQ.text}</h2>
        </div>

        {currentQ.isFreeText ? (
          <div className="space-y-4">
            <textarea
              autoFocus
              className="w-full h-32 p-4 bg-gray-50/50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-lg text-gray-800 placeholder-gray-400"
              placeholder="Tell me more..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                  handleNext((e.target as HTMLTextAreaElement).value);
                }
              }}
            />
            <button
              onClick={() => {
                const val = (document.querySelector('textarea') as HTMLTextAreaElement).value;
                if (val) handleNext(val);
              }}
              className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Continue
            </button>
            <p className="text-xs text-gray-400">Press Ctrl + Enter to continue</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {currentQ.options?.map((opt) => (
              <button
                key={opt}
                onClick={() => handleNext(opt)}
                className="w-full text-left p-4 rounded-2xl bg-gray-50/50 border border-gray-100 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all text-lg text-gray-700"
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
