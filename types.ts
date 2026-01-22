
export interface OnboardingData {
  thinkingStyle: string;
  reactionToFailure: string;
  friendType: string;
  communicationTone: string;
  internalThought: string;
  understoodTrigger: string;
  honestyVsComfort: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Memory {
  events: string[];
  plans: string[];
  goals: string[];
  emotionalPatterns: string[];
}

export interface Identity {
  id: string;
  name: string;
  onboardingData?: OnboardingData;
  messages: Message[];
  memory: Memory;
  createdAt: number;
}

export interface AppState {
  identities: Identity[];
  activeIdentityId: string | null;
}
