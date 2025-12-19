
import React, { useState, useEffect } from 'react';
import { AppView, StudentSubmission } from './types';
import StudentForm from './components/StudentForm';
import AdminDashboard from './components/AdminDashboard';
import { COLORS, Logo } from './constants';
import { CheckCircle2, LayoutDashboard, UserPlus, Lock, X } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.FORM);
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('asahi_submissions');
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load submissions", e);
      }
    }
  }, []);

  // Save to localStorage whenever submissions change
  const saveSubmissions = (newSubmissions: StudentSubmission[]) => {
    setSubmissions(newSubmissions);
    localStorage.setItem('asahi_submissions', JSON.stringify(newSubmissions));
  };

  const handleFormSubmit = (data: StudentSubmission) => {
    saveSubmissions([...submissions, data]);
    setView(AppView.SUCCESS);
  };

  const handleDelete = (id: string) => {
    if (confirm('このデータを削除してもよろしいですか？')) {
      saveSubmissions(submissions.filter(s => s.id !== id));
    }
  };

  const handleAdminClick = () => {
    if (view === AppView.ADMIN) {
      setView(AppView.FORM);
    } else {
      setShowAuthModal(true);
      setAuthError(false);
      setPassword('');
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'asahi') {
      setView(AppView.ADMIN);
      setShowAuthModal(false);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const SuccessView = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-white">
      <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
        <CheckCircle2 size={48} className="text-green-500" />
      </div>
      <Logo className="mb-8" />
      <h2 className="text-2xl font-bold mb-2 text-gray-800">ご協力ありがとうございます</h2>
      <p className="text-center text-gray-500 mb-10 max-w-xs mx-auto leading-relaxed">
        アンケートが送信されました。本日お会いできることを楽しみにしています。
      </p>
      <button 
        onClick={() => setView(AppView.FORM)}
        className="px-8 py-3 rounded-full text-white font-bold transition-transform active:scale-95"
        style={{ backgroundColor: COLORS.primary }}
      >
        戻る
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* View Switcher for internal demo use */}
      <div className="fixed bottom-4 left-4 z-50 flex gap-2 no-print">
        <button 
          onClick={() => setView(AppView.FORM)}
          className={`p-3 rounded-full shadow-lg border-2 ${view === AppView.FORM || view === AppView.SUCCESS ? 'bg-red-600 text-white border-white' : 'bg-white text-gray-400 border-transparent'}`}
          title="フォーム表示"
          style={(view === AppView.FORM || view === AppView.SUCCESS) ? { backgroundColor: COLORS.primary } : {}}
        >
          <UserPlus size={20} />
        </button>
        <button 
          onClick={handleAdminClick}
          className={`p-3 rounded-full shadow-lg border-2 ${view === AppView.ADMIN ? 'bg-slate-800 text-white border-white' : 'bg-white text-gray-400 border-transparent'}`}
          title="管理者画面"
          style={view === AppView.ADMIN ? { backgroundColor: COLORS.secondary } : {}}
        >
          <LayoutDashboard size={20} />
        </button>
      </div>

      {/* Admin Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full relative shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
            >
              <X size={18} />
            </button>
            
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                <Lock className="text-red-600" size={28} />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-xl font-black text-gray-800">管理者認証</h2>
                <p className="text-xs text-gray-500 font-bold">パスワードを入力してください</p>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div className="space-y-1">
                  <input 
                    autoFocus
                    type="password"
                    placeholder="Password"
                    className={`w-full px-5 py-4 bg-gray-50 rounded-2xl border-2 outline-none transition-all text-center font-bold tracking-widest ${
                      authError ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-red-200 focus:bg-white'
                    }`}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setAuthError(false);
                    }}
                  />
                  {authError && (
                    <p className="text-[10px] text-red-500 font-bold">パスワードが正しくありません</p>
                  )}
                </div>
                
                <button 
                  type="submit"
                  className="w-full py-4 bg-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-100 active:scale-95 transition-all"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  ログイン
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <main>
        {view === AppView.FORM && <StudentForm onSubmit={handleFormSubmit} />}
        {view === AppView.SUCCESS && <SuccessView />}
        {view === AppView.ADMIN && (
          <AdminDashboard 
            submissions={submissions} 
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
};

export default App;
