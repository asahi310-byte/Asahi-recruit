
import React from 'react';

export const COLORS = {
  primary: '#C02E2D', // Corporate Red
  secondary: '#333333', // Dark Grey for text
  slate: '#475569',
  navy: '#223555',
  text: '#333333',
  background: '#F8F9FA'
};

export const Logo: React.FC<{ className?: string; horizontal?: boolean }> = ({ className, horizontal = true }) => (
  <div className={`flex ${horizontal ? 'flex-row items-center gap-4' : 'flex-col items-center gap-1'} ${className}`}>
    <div className={`flex flex-col ${horizontal ? 'items-start' : 'items-center'}`}>
      <span className="text-3xl font-black tracking-[0.05em] leading-none mb-1 text-slate-800" style={{ fontFamily: 'sans-serif' }}>ASAHIDOBOKU</span>
      <span className="text-sm font-bold tracking-tight text-slate-600">朝日土木株式会社</span>
    </div>
  </div>
);

export const GRAD_YEARS = ['2025年卒', '2026年卒', '2027年卒', '2028年卒', '既卒・その他'];
export const INTEREST_TAGS = ['土木施工管理', '建築施工管理', '設計・積算', '事務・フロント', 'インターン希望'];

export const JOB_VALUES = ['給与', '休日', '福利厚生', '人間関係（環境）'];

export const REAL_CONCERNS = [
  '職場の「リアルな雰囲気」を知りたい（仲は良い？）',
  'ぶっちゃけ「お休みや残業」ってどうですか？',
  '入社1年目に「具体的に何をやるか」知りたい',
  'どんな人が「向いている」か教えてほしい'
];
