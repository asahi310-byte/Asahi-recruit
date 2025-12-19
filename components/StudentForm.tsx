
import React, { useState } from 'react';
import { COLORS, Logo, GRAD_YEARS, JOB_VALUES, REAL_CONCERNS } from '../constants';
import { ContactMethod, StudentSubmission } from '../types';
import { Phone, Sparkles, Building2, Trees, Smile, Heart, Rocket, Target, Edit3, ShieldCheck } from 'lucide-react';
import { generateStudentSummary } from '../services/geminiService';

interface StudentFormProps {
  onSubmit: (data: StudentSubmission) => void;
}

const MOODS = [
  { emoji: '🔥', label: 'やる気満々！' },
  { emoji: '🍵', label: 'ちょっと一息' },
  { emoji: '🫀', label: '緊張してます' },
  { emoji: '🍱', label: 'お腹空いた' },
  { emoji: '💡', label: '興味あり！' }
];

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    university: '',
    gradYear: GRAD_YEARS[0],
    phoneNumber: '',
    email: '',
    preferredContact: ContactMethod.PHONE,
    canFollowUp: true,
    interests: [] as string[],
    jobValues: [] as string[],
    otherJobValue: '',
    concerns: [] as string[],
    otherConcern: '',
    futureVision: '',
    comments: '',
    mood: MOODS[0].label,
    smallFlex: '',
    vibePreference: 'none' as 'nature' | 'urban' | 'none'
  });

  const toggleJobValue = (val: string) => {
    setFormData(prev => ({
      ...prev,
      jobValues: prev.jobValues.includes(val) 
        ? prev.jobValues.filter(v => v !== val) 
        : [...prev.jobValues, val]
    }));
  };

  const toggleConcern = (concern: string) => {
    setFormData(prev => ({
      ...prev,
      concerns: prev.concerns.includes(concern) 
        ? prev.concerns.filter(c => c !== concern) 
        : [...prev.concerns, concern]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    const submission: StudentSubmission = {
      ...formData,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    } as StudentSubmission;

    const aiSummary = await generateStudentSummary(submission);
    submission.aiSummary = aiSummary;

    onSubmit(submission);
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg pb-10">
      <div className="bg-white pt-12 pb-8 px-6 sticky top-0 z-10 border-b border-gray-100 flex flex-col items-center shadow-sm">
        <Logo horizontal={false} />
        <div className="mt-4 px-4 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-bold tracking-widest uppercase">
          就活フェア・カウンセリングシート
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-12">
        {/* コンディション */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Smile className="text-red-500" size={18} />
            <h2 className="font-bold text-gray-800">今のコンディションは？</h2>
          </div>
          <div className="flex justify-between gap-1 overflow-x-auto pb-2 scrollbar-hide">
            {MOODS.map(m => (
              <button
                key={m.label}
                type="button"
                onClick={() => setFormData({...formData, mood: m.label})}
                className={`flex flex-col items-center min-w-[64px] p-2 rounded-xl transition-all border-2 ${
                  formData.mood === m.label 
                    ? 'border-red-500 bg-red-50 scale-105 shadow-sm' 
                    : 'border-transparent bg-gray-50'
                }`}
              >
                <span className="text-2xl mb-1">{m.emoji}</span>
                <span className="text-[10px] font-bold text-gray-600">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* STEP 1: 基本情報 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: COLORS.primary }}></div>
            <h2 className="font-bold text-lg text-gray-800 tracking-tight">STEP 1：基本情報</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            <input 
              required
              type="text" 
              placeholder="お名前"
              className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-red-200 focus:bg-white outline-none transition-all placeholder:text-gray-300 font-medium"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
            <input 
              required
              type="text" 
              placeholder="学校名・学部"
              className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-red-200 focus:bg-white outline-none transition-all placeholder:text-gray-300 font-medium"
              value={formData.university}
              onChange={e => setFormData({...formData, university: e.target.value})}
            />
            <div className="relative">
              <select 
                className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-red-200 focus:bg-white outline-none appearance-none font-bold text-gray-700"
                value={formData.gradYear}
                onChange={e => setFormData({...formData, gradYear: e.target.value})}
              >
                {GRAD_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
            </div>
          </div>
        </div>

        {/* STEP 2: あなたについて & 就活の軸 */}
        <div className="space-y-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: COLORS.primary }}></div>
            <h2 className="font-bold text-lg text-gray-800 tracking-tight">STEP 2：あなたについて</h2>
          </div>

          <div className="bg-slate-800 p-6 rounded-[2.5rem] text-white shadow-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-yellow-400" size={18} />
              <h2 className="font-bold text-sm">履歴書に書かない「プチ自慢」は？</h2>
            </div>
            <textarea 
              rows={2}
              placeholder="例：歌が得意、毎日5km走ってる、パスタだけは究極に作れる..."
              className="w-full px-4 py-4 bg-white/10 rounded-2xl border-none focus:ring-2 focus:ring-white/30 outline-none transition-all placeholder:text-white/20 text-sm"
              value={formData.smallFlex}
              onChange={e => setFormData({...formData, smallFlex: e.target.value})}
            />
          </div>

          {/* 就活で重視するポイント */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-red-500" size={18} />
              <label className="text-sm font-bold text-gray-800">就活で重視するポイントは？</label>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {JOB_VALUES.map(val => (
                <button
                  key={val}
                  type="button"
                  onClick={() => toggleJobValue(val)}
                  className={`p-4 rounded-xl text-xs font-bold border-2 transition-all ${
                    formData.jobValues.includes(val) 
                      ? 'border-red-500 bg-red-50 text-red-600' 
                      : 'border-gray-50 bg-gray-50 text-gray-400'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border-2 border-transparent focus-within:border-red-100 transition-all">
              <label className="text-[10px] font-black text-gray-400 mb-2 block">その他</label>
              <textarea 
                placeholder="自由に書き込んでください..."
                className="w-full bg-transparent border-none focus:ring-0 outline-none text-sm font-medium p-0"
                value={formData.otherJobValue}
                onChange={e => setFormData({...formData, otherJobValue: e.target.value})}
                rows={1}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 ml-2">働くならどっちの環境？</label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setFormData({...formData, vibePreference: 'nature'})}
                className={`flex-1 p-5 rounded-3xl flex flex-col items-center gap-2 transition-all border-2 ${
                  formData.vibePreference === 'nature' ? 'border-green-500 bg-green-50 shadow-inner' : 'border-gray-50 bg-gray-50 text-gray-400'
                }`}
              >
                <Trees size={32} className={formData.vibePreference === 'nature' ? 'text-green-600' : ''} />
                <span className="text-[10px] font-bold">自然豊かな現場</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, vibePreference: 'urban'})}
                className={`flex-1 p-5 rounded-3xl flex flex-col items-center gap-2 transition-all border-2 ${
                  formData.vibePreference === 'urban' ? 'border-blue-500 bg-blue-50 shadow-inner' : 'border-gray-50 bg-gray-50 text-gray-400'
                }`}
              >
                <Building2 size={32} className={formData.vibePreference === 'urban' ? 'text-blue-600' : ''} />
                <span className="text-[10px] font-bold">便利な都市の現場</span>
              </button>
            </div>
          </div>
        </div>

        {/* STEP 3: ぶっちゃけ質問 */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: COLORS.primary }}></div>
            <h2 className="font-bold text-lg text-gray-800 tracking-tight">STEP 3：ぶっちゃけ、ここが聞きたい！</h2>
          </div>
          <p className="text-[10px] text-gray-400 -mt-4 ml-4">複数回答OKです！個別に詳しくお話しします。</p>
          <div className="space-y-3">
            {REAL_CONCERNS.map(concern => (
              <button
                key={concern}
                type="button"
                onClick={() => toggleConcern(concern)}
                className={`w-full text-left p-4 rounded-2xl text-xs font-bold leading-relaxed border-2 transition-all flex items-center gap-3 ${
                  formData.concerns.includes(concern) 
                    ? 'border-red-500 bg-red-50 text-red-700 shadow-sm' 
                    : 'border-gray-100 bg-white text-gray-600'
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex-shrink-0 border-2 flex items-center justify-center ${
                  formData.concerns.includes(concern) ? 'border-red-500 bg-red-500 text-white' : 'border-gray-200'
                }`}>
                  {formData.concerns.includes(concern) && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
                {concern}
              </button>
            ))}
            
            <div className="p-4 rounded-2xl border-2 border-gray-100 bg-white space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex-shrink-0 border-2 border-gray-200 bg-gray-100 flex items-center justify-center">
                   <Edit3 size={10} className="text-gray-400" />
                </div>
                <span className="text-xs font-bold text-gray-600">その他なんでも「　　　」</span>
              </div>
              <textarea 
                placeholder="ここに自由に書き込んでください..."
                className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-red-100 outline-none transition-all text-sm font-medium"
                value={formData.otherConcern}
                onChange={e => setFormData({...formData, otherConcern: e.target.value})}
                rows={2}
              />
            </div>
          </div>
        </div>

        {/* STEP 4: 未来のビジョン */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: COLORS.primary }}></div>
            <h2 className="font-bold text-lg text-gray-800 tracking-tight">STEP 4：未来の自分へのメッセージ</h2>
          </div>
          <div className="bg-red-50/30 p-6 rounded-[2.5rem] border border-red-100">
            <div className="flex items-center gap-2 mb-3">
              <Target className="text-red-500" size={18} />
              <h3 className="font-bold text-gray-800">3年後、どんな風になっていたい？</h3>
            </div>
            <textarea 
              rows={3}
              placeholder="例：後輩に頼られたい、バリバリ稼ぎたい！...など"
              className="w-full px-5 py-4 bg-white rounded-2xl border-none focus:ring-2 focus:ring-red-200 outline-none transition-all text-sm font-medium shadow-sm"
              value={formData.futureVision}
              onChange={e => setFormData({...formData, futureVision: e.target.value})}
            />
          </div>
        </div>

        {/* Section 5: ご連絡先 */}
        <div className="space-y-6 border-t pt-10">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: COLORS.primary }}></div>
            <h2 className="font-bold text-lg text-gray-800 tracking-tight text-center">最後にご連絡先</h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 bg-gray-50 rounded-2xl px-5 py-1 focus-within:bg-white focus-within:ring-2 focus-within:ring-red-100 transition-all shadow-inner">
              <Phone size={16} className="text-gray-400" />
              <input 
                required
                type="tel" 
                placeholder="電話番号（090...）"
                className="w-full py-4 bg-transparent border-none focus:ring-0 outline-none font-bold text-gray-700"
                value={formData.phoneNumber}
                onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {Object.values(ContactMethod).map(method => (
              <button
                key={method}
                type="button"
                onClick={() => setFormData({...formData, preferredContact: method})}
                className={`py-3 rounded-2xl text-[10px] font-black border-2 transition-all ${
                  formData.preferredContact === method 
                    ? 'border-red-500 bg-red-50 text-red-600' 
                    : 'border-gray-100 bg-gray-50 text-gray-400'
                }`}
              >
                {method}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-4 p-6 bg-red-50 rounded-[2rem] cursor-pointer border-2 border-red-100 active:scale-95 transition-all shadow-sm">
            <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors ${
              formData.canFollowUp ? 'bg-red-500 border-red-500' : 'bg-white border-red-200'
            }`}>
              {formData.canFollowUp && <Heart size={14} className="text-white fill-white" />}
            </div>
            <input 
              type="checkbox" 
              className="hidden"
              checked={formData.canFollowUp}
              onChange={e => setFormData({...formData, canFollowUp: e.target.checked})}
            />
            <span className="text-[11px] font-black text-red-900 leading-snug">後日、朝日土木の担当から<br/>お話しを伺ってもいいですか？</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-6 rounded-[2.5rem] text-white font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-red-200 active:scale-95 transition-all disabled:opacity-50"
          style={{ backgroundColor: COLORS.primary }}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce"></div>
              <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          ) : (
            <>
              送信する
              <Rocket size={24} />
            </>
          )}
        </button>

        <p className="text-[10px] text-center text-gray-400 mt-6 leading-relaxed font-bold">
          朝日土木株式会社 採用チーム
        </p>
      </form>
    </div>
  );
};

export default StudentForm;
