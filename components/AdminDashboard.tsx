
import React, { useState } from 'react';
import { StudentSubmission, ContactMethod } from '../types';
import { COLORS, Logo } from '../constants';
import { Search, UserCheck, Phone, Mail, MessageCircle, Clock, Trash2, Sparkles, Smile, MapPin, Target, AlertCircle, Edit3, QrCode, X, ExternalLink, ShieldCheck } from 'lucide-react';

interface AdminDashboardProps {
  submissions: StudentSubmission[];
  onDelete: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ submissions, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showQR, setShowQR] = useState(false);
  
  const filtered = submissions.filter(s => 
    s.name.includes(searchTerm) || 
    s.university.includes(searchTerm)
  ).sort((a, b) => b.timestamp - a.timestamp);

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('ja-JP', { 
      month: 'short',
      day: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    }).format(new Date(ts));
  };

  const getContactIcon = (method: ContactMethod) => {
    switch (method) {
      case ContactMethod.PHONE: return <Phone size={14} />;
      case ContactMethod.EMAIL: return <Mail size={14} />;
      case ContactMethod.LINE: return <MessageCircle size={14} />;
      default: return null;
    }
  };

  const currentUrl = window.location.href;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(currentUrl)}`;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <Logo className="mb-2 scale-110 origin-left" />
          <h1 className="text-3xl font-black mt-4" style={{ color: COLORS.secondary }}>来場学生一覧</h1>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={() => setShowQR(true)}
            className="flex items-center gap-2 px-6 py-4 bg-red-600 text-white rounded-[2rem] font-bold shadow-lg shadow-red-100 hover:bg-red-700 transition-all active:scale-95"
          >
            <QrCode size={20} />
            学生にスキャン用QRを表示
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="名前・大学で検索..."
              className="w-full pl-12 pr-6 py-4 border border-gray-100 rounded-[2rem] text-sm font-bold focus:outline-none focus:ring-2 focus:ring-red-100 shadow-sm transition-all bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* QRコードモーダル */}
      {showQR && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl">
            <button 
              onClick={() => setShowQR(false)}
              className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="text-center space-y-6">
              <h2 className="text-xl font-black text-gray-800">学生用QRコード</h2>
              <div className="bg-gray-50 p-6 rounded-[2rem] flex items-center justify-center border-4 border-white shadow-inner">
                <img src={qrCodeUrl} alt="QR Code" className="w-full h-auto rounded-xl" />
              </div>
              <div className="flex flex-col items-center gap-2 pt-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">URL</p>
                <div className="text-[10px] font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-full max-w-full truncate">
                  {currentUrl}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-32 bg-white rounded-[3rem] shadow-sm border border-dashed border-gray-200">
            <p className="text-gray-400 font-bold">登録データなし</p>
          </div>
        ) : (
          filtered.map(s => (
            <div key={s.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-50 hover:shadow-2xl transition-all relative group flex flex-col h-full overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-2xl font-black">{s.name}</h3>
                    <span className="text-[10px] px-3 py-1 bg-red-50 text-red-600 rounded-full font-black tracking-widest">{s.gradYear}</span>
                  </div>
                  <p className="text-sm text-gray-400 font-bold">{s.university}</p>
                </div>
                <div className={`p-3 rounded-2xl ${s.canFollowUp ? 'bg-red-500 text-white shadow-lg shadow-red-100' : 'bg-gray-100 text-gray-300'}`}>
                  <UserCheck size={24} />
                </div>
              </div>

              {/* 軸 */}
              <div className="mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                 <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                  <ShieldCheck size={12} className="text-blue-500" /> 就活の軸
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {s.jobValues && s.jobValues.map((v, i) => (
                    <span key={i} className="text-[10px] font-bold bg-white text-gray-600 px-2 py-1 rounded-lg shadow-sm">{v}</span>
                  ))}
                  {s.otherJobValue && (
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-1 rounded-lg italic">「{s.otherJobValue}」</span>
                  )}
                </div>
              </div>

              {/* 質問 */}
              <div className="mb-6 space-y-2">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                  <AlertCircle size={12} className="text-red-400" /> 知りたいこと
                </div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {s.concerns && s.concerns.map((c, i) => (
                    <div key={i} className="text-[10px] bg-red-50 text-red-700 px-2.5 py-1 rounded-lg font-bold">
                      {c.split('（')[0]}
                    </div>
                  ))}
                </div>
                {s.otherConcern && (
                  <div className="bg-orange-50 p-3 rounded-xl border border-orange-100">
                    <div className="text-orange-600 font-black text-[9px] mb-1 uppercase tracking-widest">自由記述の回答</div>
                    <p className="text-[11px] text-orange-800 font-bold leading-relaxed">{s.otherConcern}</p>
                  </div>
                )}
              </div>

              {/* AI要約 */}
              {s.aiSummary && (
                <div className="mb-6">
                  <div className="text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">AI Recruiter Memo</div>
                  <div className="text-xs text-red-800 bg-red-50/70 p-4 rounded-2xl border border-red-100 font-bold leading-relaxed">
                    {s.aiSummary}
                  </div>
                </div>
              )}

              <div className="mt-auto space-y-4 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Contact</span>
                    <span className="text-sm font-black text-gray-800">{s.phoneNumber}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-2xl font-black text-gray-600 text-[11px]">
                    {getContactIcon(s.preferredContact)}
                    {s.preferredContact}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                  <Clock size={12} /> {formatDate(s.timestamp)}
                </div>
              </div>

              <button 
                onClick={() => onDelete(s.id)}
                className="absolute top-4 right-4 text-gray-200 hover:text-red-500 opacity-0 group-hover:opacity-100 p-2"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
