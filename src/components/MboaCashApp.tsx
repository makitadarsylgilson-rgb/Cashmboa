import React, { useState, useEffect } from "react";
import { 
  Wallet, 
  CheckCircle2, 
  ArrowUpRight, 
  Smartphone, 
  History, 
  TrendingUp, 
  Clock, 
  AlertCircle,
  LogOut,
  User,
  LayoutDashboard,
  Gift
} from "lucide-react";
import { cn } from "@/src/lib/utils";

interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  completed: boolean;
}

interface Transaction {
  id: string;
  type: "gain" | "withdrawal";
  amount: number;
  date: string;
  status: "completed" | "pending";
  method?: string;
}

export const MboaCashApp: React.FC = () => {
  const [balance, setBalance] = useState(0);
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Regarder une publicité", description: "Regardez une vidéo de 30 secondes pour gagner 500 FCFA.", reward: 500, completed: false },
    { id: "2", title: "Répondre à un sondage", description: "Donnez votre avis sur les produits locaux.", reward: 500, completed: false },
    { id: "3", title: "Partager l'application", description: "Invitez un ami à rejoindre Mboa Cash.", reward: 500, completed: false },
    { id: "4", title: "Tester une application", description: "Téléchargez et ouvrez une application partenaire.", reward: 500, completed: false },
    { id: "5", title: "Suivre sur Facebook", description: "Abonnez-vous à notre page officielle.", reward: 500, completed: false },
  ]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawNumber, setWithdrawNumber] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState(500);
  const [activeTab, setActiveTab] = useState<"dashboard" | "tasks" | "history">("dashboard");

  const completeTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: true } : t));
      setBalance(prev => prev + task.reward);
      setTransactions([{
        id: Math.random().toString(36).substr(2, 9),
        type: "gain",
        amount: task.reward,
        date: new Date().toLocaleString(),
        status: "completed"
      }, ...transactions]);
    }
  };

  const handleWithdraw = () => {
    if (withdrawAmount < 500) {
      alert("Le montant minimum de retrait est de 500 FCFA.");
      return;
    }
    if (withdrawAmount > balance) {
      alert("Solde insuffisant.");
      return;
    }
    if (!withdrawNumber.match(/^(06|05|04)\d{7}$/)) {
      alert("Veuillez entrer un numéro Airtel Money valide (ex: 06 123 4567).");
      return;
    }

    setBalance(prev => prev - withdrawAmount);
    setTransactions([{
      id: Math.random().toString(36).substr(2, 9),
      type: "withdrawal",
      amount: withdrawAmount,
      date: new Date().toLocaleString(),
      status: "pending",
      method: `Airtel Money (${withdrawNumber})`
    }, ...transactions]);
    
    setShowWithdrawModal(false);
    alert("Demande de retrait envoyée ! Vous recevrez vos fonds sous 24h.");
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-emerald-700 text-white px-6 py-6 sticky top-0 z-40 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-700 shadow-inner">
              <Wallet className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Mboa Cash</h1>
              <p className="text-emerald-100 text-xs font-medium uppercase tracking-widest">Congo Brazzaville</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-emerald-200 text-[10px] font-bold uppercase">Solde Actuel</p>
            <p className="text-2xl font-black">{balance.toLocaleString()} FCFA</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full p-4 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex bg-white p-1 rounded-2xl border border-emerald-100 shadow-sm">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === "dashboard" ? "bg-emerald-600 text-white shadow-md" : "text-emerald-800 hover:bg-emerald-50"
            )}
          >
            <LayoutDashboard className="w-4 h-4" />
            Accueil
          </button>
          <button 
            onClick={() => setActiveTab("tasks")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === "tasks" ? "bg-emerald-600 text-white shadow-md" : "text-emerald-800 hover:bg-emerald-50"
            )}
          >
            <Gift className="w-4 h-4" />
            Tâches
          </button>
          <button 
            onClick={() => setActiveTab("history")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === "history" ? "bg-emerald-600 text-white shadow-md" : "text-emerald-800 hover:bg-emerald-50"
            )}
          >
            <History className="w-4 h-4" />
            Historique
          </button>
        </div>

        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-3xl card-shadow border border-emerald-50">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <p className="text-zinc-500 text-xs font-bold uppercase">Gains Totaux</p>
                <p className="text-xl font-bold text-emerald-900">
                  {(transactions.filter(t => t.type === "gain").reduce((acc, t) => acc + t.amount, 0)).toLocaleString()} FCFA
                </p>
              </div>
              <div className="bg-white p-6 rounded-3xl card-shadow border border-emerald-50">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <p className="text-zinc-500 text-xs font-bold uppercase">Retraits</p>
                <p className="text-xl font-bold text-orange-900">
                  {(transactions.filter(t => t.type === "withdrawal").reduce((acc, t) => acc + t.amount, 0)).toLocaleString()} FCFA
                </p>
              </div>
            </div>

            {/* Withdraw Action */}
            <div className="bg-emerald-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800 rounded-full -mr-16 -mt-16 opacity-50" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Retirer vos gains</h3>
                <p className="text-emerald-300 text-sm mb-6">Transférez votre argent directement sur votre compte Airtel Money.</p>
                <button 
                  onClick={() => setShowWithdrawModal(true)}
                  className="w-full bg-white text-emerald-900 py-4 rounded-2xl font-black text-lg hover:bg-emerald-50 transition-colors shadow-lg"
                >
                  Retirer maintenant
                </button>
                <p className="text-center mt-4 text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
                  Minimum: 500 FCFA • Sans frais
                </p>
              </div>
            </div>

            {/* Promotion */}
            <div className="bg-white p-6 rounded-3xl border-2 border-dashed border-emerald-200 flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0">
                <Smartphone className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-emerald-900">Airtel Money Ready</h4>
                <p className="text-xs text-zinc-500">Service disponible 24h/24 au Congo Brazzaville.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "tasks" && (
          <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-lg font-bold text-emerald-900">Tâches Disponibles</h3>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                {tasks.filter(t => !t.completed).length} nouvelles
              </span>
            </div>
            {tasks.map((task) => (
              <div 
                key={task.id} 
                className={cn(
                  "bg-white p-5 rounded-3xl border transition-all flex items-center justify-between",
                  task.completed ? "opacity-60 border-zinc-100" : "card-shadow border-emerald-50"
                )}
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-emerald-900">{task.title}</h4>
                  <p className="text-xs text-zinc-500">{task.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                      +{task.reward} FCFA
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => completeTask(task.id)}
                  disabled={task.completed}
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                    task.completed ? "bg-zinc-100 text-zinc-400" : "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:scale-105"
                  )}
                >
                  {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "history" && (
          <div className="space-y-4 animate-in fade-in duration-500">
            <h3 className="text-lg font-bold text-emerald-900 px-2">Historique des transactions</h3>
            {transactions.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-emerald-200">
                <History className="w-12 h-12 text-emerald-100 mx-auto mb-4" />
                <p className="text-zinc-400 text-sm">Aucune transaction pour le moment.</p>
              </div>
            ) : (
              transactions.map((t) => (
                <div key={t.id} className="bg-white p-4 rounded-2xl border border-emerald-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      t.type === "gain" ? "bg-emerald-100 text-emerald-600" : "bg-orange-100 text-orange-600"
                    )}>
                      {t.type === "gain" ? <TrendingUp className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-emerald-900">
                        {t.type === "gain" ? "Gain de tâche" : "Retrait Airtel Money"}
                      </p>
                      <p className="text-[10px] text-zinc-400">{t.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-sm font-black",
                      t.type === "gain" ? "text-emerald-600" : "text-orange-600"
                    )}>
                      {t.type === "gain" ? "+" : "-"}{t.amount} FCFA
                    </p>
                    <div className="flex items-center justify-end gap-1">
                      {t.status === "pending" ? (
                        <Clock className="w-3 h-3 text-orange-400" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      )}
                      <span className={cn(
                        "text-[9px] font-bold uppercase",
                        t.status === "pending" ? "text-orange-400" : "text-emerald-400"
                      )}>
                        {t.status === "pending" ? "En attente" : "Terminé"}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* Withdrawal Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-900/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 mx-auto mb-4">
                <Smartphone className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-emerald-900">Retrait Airtel Money</h3>
              <p className="text-sm text-zinc-500">Entrez vos informations pour recevoir vos fonds.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-2">Numéro Airtel Money</label>
                <input 
                  type="text" 
                  placeholder="06 123 4567"
                  value={withdrawNumber}
                  onChange={(e) => setWithdrawNumber(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl px-5 py-4 text-lg font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-2">Montant (FCFA)</label>
                <input 
                  type="number" 
                  min="500"
                  step="500"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl px-5 py-4 text-lg font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
                <div className="flex justify-between px-2">
                  <span className="text-[10px] text-zinc-400">Min: 500 FCFA</span>
                  <span className="text-[10px] text-emerald-600 font-bold">Max: {balance} FCFA</span>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-4 rounded-2xl flex gap-3">
              <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
              <p className="text-[10px] text-orange-800 leading-relaxed">
                Assurez-vous que le numéro est correct. Les transferts Airtel Money sont définitifs et ne peuvent pas être annulés.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => setShowWithdrawModal(false)}
                className="flex-1 py-4 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-50 transition-colors"
              >
                Annuler
              </button>
              <button 
                onClick={handleWithdraw}
                className="flex-[2] bg-emerald-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-colors"
              >
                Confirmer le retrait
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer / Bottom Nav Spacer */}
      <footer className="py-12 text-center text-emerald-800/40">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em]">Mboa Cash &copy; 2026 • Congo Brazzaville</p>
      </footer>
    </div>
  );
};
