
export enum ContactMethod {
  PHONE = '電話',
  EMAIL = 'メール',
  LINE = 'LINE',
  SMS = 'SMS'
}

export interface StudentSubmission {
  id: string;
  timestamp: number;
  name: string;
  university: string;
  gradYear: string;
  phoneNumber: string;
  email: string;
  preferredContact: ContactMethod;
  canFollowUp: boolean;
  interests: string[];
  comments: string;
  // Fun & Insight fields
  mood: string;
  smallFlex: string;
  vibePreference: 'nature' | 'urban' | 'none';
  // Job Values
  jobValues: string[];
  otherJobValue: string;
  // New fields
  concerns: string[];
  otherConcern: string; 
  futureVision: string;
  aiSummary?: string;
}

export enum AppView {
  FORM = 'form',
  SUCCESS = 'success',
  ADMIN = 'admin'
}
