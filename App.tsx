
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Pricing from './components/Pricing';

interface Admission {
  id: string;
  phone: string;
  time: string;
}

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'confirming' | 'submitting' | 'success'>('idle');
  const [currentPaymentId, setCurrentPaymentId] = useState<number>(45);
  
  const [admissions, setAdmissions] = useState<Admission[]>([
    { id: '44', phone: '675******7', time: 'il y a 5 min' },
    { id: '43', phone: '691******2', time: 'il y a 14 min' },
    { id: '42', phone: '655******9', time: 'il y a 28 min' },
    { id: '41', phone: '677******4', time: 'il y a 1 h' },
    { id: '40', phone: '690******0', time: 'il y a 2 h' }
  ]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);

    const savedCounter = localStorage.getItem('niass_payment_counter');
    if (savedCounter) {
      setCurrentPaymentId(parseInt(savedCounter, 10));
    } else {
      localStorage.setItem('niass_payment_counter', '45');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const galleryItems = [
    { url: 'https://i.postimg.cc/bJY6rgS1/48034247-005-926e.jpg', label: 'VIP' },
    { url: 'https://i.postimg.cc/B68m26N4/l8gxkje4px281.webp', label: 'Naomi' },
    { url: 'https://i.postimg.cc/Kvs4H8D6/download-(2).jpg', label: 'Valencia' },
    { url: 'https://i.postimg.cc/PJJTW19S/images-(2).jpg', label: 'darline' },
    { url: 'https://i.postimg.cc/D065TXwR/images-(5).jpg', label: 'Dorine' },
    { url: 'https://i.postimg.cc/15zrF4zM/images-(4).jpg', label: 'Prestige' },
    { url: 'https://i.postimg.cc/Qd2QvbqV/femme-noire-sexy-du-79-veut-baiser-227x300.jpg', label: 'Top Model' }
  ];

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappNumber) return;
    setPaymentStatus('confirming');
  };

  const finalValidation = () => {
    setPaymentStatus('submitting');
    setTimeout(() => {
      setPaymentStatus('success');
      const masked = whatsappNumber.length > 5 
        ? whatsappNumber.substring(0, 3) + "******" + whatsappNumber.slice(-1) 
        : whatsappNumber;
        
      const newAdmission = { 
        id: String(currentPaymentId), 
        phone: masked, 
        time: 'À l\'instant' 
      };
      
      setAdmissions([newAdmission, ...admissions.slice(0, 4)]);
      const nextId = currentPaymentId + 1;
      setCurrentPaymentId(nextId);
      localStorage.setItem('niass_payment_counter', nextId.toString());
    }, 3000);
  };

  const openPayment = () => {
    setIsPaymentModalOpen(true);
    setPaymentStatus('idle');
    setWhatsappNumber('');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 max-w-[450px] mx-auto ${isScrolled ? 'bg-black/90 backdrop-blur-md py-3 border-b border-white/10' : 'bg-transparent py-6'}`}>
        <div className="px-5 flex justify-between items-center">
          <div className="flex items-center gap-2" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center font-black text-xl text-white shadow-lg shadow-rose-600/30">N</div>
            <span className="text-xl font-black tracking-tighter uppercase italic">NIASS <span className="text-rose-500 underline decoration-rose-500/30">CLUB</span></span>
          </div>
          {isScrolled && (
            <button 
              onClick={openPayment}
              className="px-5 py-2 bg-rose-600 text-white text-[10px] font-black rounded-xl uppercase tracking-widest shadow-xl shadow-rose-600/20 active:scale-95 transition-all"
            >
              S'ADMETTRE
            </button>
          )}
        </div>
      </nav>

      <Hero onJoin={openPayment} />

      {/* New Section: How the Group Functions */}
      <section className="py-20 px-6 bg-[#080808] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-600/5 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="relative z-10">
          <div className="text-center mb-12">
            <span className="text-rose-500 text-[10px] font-black uppercase tracking-[0.4em] block mb-2">IMMERSION</span>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter leading-tight">Vie dans le <br/><span className="text-rose-500">Groupe VIP</span></h2>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 rounded-[2.5rem] border-l-4 border-l-rose-600 shadow-xl shadow-rose-600/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-rose-600/20 flex items-center justify-center text-rose-500 font-black italic">01</div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white italic">Mises à jour Quotidiennes</h3>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed font-bold uppercase tracking-tight">
                Chaque matin, Gladys Laure publie le catalogue des modèles disponibles pour la journée à Yaoundé et Douala. Chaque profil est authentifié.
              </p>
            </div>

            <div className="glass-card p-6 rounded-[2.5rem] border-l-4 border-l-rose-600 shadow-xl shadow-rose-600/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-rose-600/20 flex items-center justify-center text-rose-500 font-black italic">02</div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white italic">Réservation Directe</h3>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed font-bold uppercase tracking-tight">
                Vous contactez Gladys en privé ou via le lien sous le profil. Vous indiquez votre ID Membre et le modèle choisi. Pas de questions inutiles.
              </p>
            </div>

            <div className="glass-card p-6 rounded-[2.5rem] border-l-4 border-l-rose-600 shadow-xl shadow-rose-600/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-rose-600/20 flex items-center justify-center text-rose-500 font-black italic">03</div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white italic">Logistique & Transport</h3>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed font-bold uppercase tracking-tight">
                Le Club coordonne le déplacement sécurisé. Le transport est inclus dans votre abonnement. Vous ne payez que pour le moment passé avec le modèle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-16 bg-black px-4">
        <div className="text-center mb-10">
          <span className="text-rose-500 text-[10px] font-black uppercase tracking-[0.3em] block mb-2">CATALOGUE</span>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter leading-none text-white">Nos <span className="text-rose-500">Privilèges</span></h2>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {galleryItems.map((item, idx) => (
            <div key={idx} className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl border border-white/10">
              <img src={item.url} alt={item.label} className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex items-end p-4">
                <span className="text-[9px] font-black italic tracking-widest text-white uppercase bg-rose-600/80 px-2.5 py-1.5 rounded-lg shadow-xl backdrop-blur-sm">{item.label}</span>
              </div>
            </div>
          ))}
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-900 border-2 border-dashed border-rose-600/30 flex flex-col items-center justify-center p-6 text-center group active:scale-95 transition-transform cursor-pointer" onClick={openPayment}>
             <div className="w-12 h-12 rounded-full bg-rose-600/20 flex items-center justify-center mb-4 group-hover:bg-rose-600/40 transition-colors">
                <svg className="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
             </div>
             <p className="text-[11px] font-black text-white uppercase tracking-widest italic leading-tight">Et bien d'autres...</p>
             <p className="text-[8px] text-gray-600 uppercase mt-2 font-bold tracking-tight">Accédez au catalogue complet de 75+ modèles</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-zinc-950 border-y border-white/5">
        <div className="text-center mb-10">
          <span className="text-rose-500 text-[10px] font-black uppercase tracking-[0.3em] block mb-2">DERNIÈRES ACTIVITÉS</span>
          <h2 className="text-2xl font-black italic uppercase tracking-tighter leading-tight text-white">Admissions <br/><span className="text-rose-500">Récentes</span></h2>
        </div>
        <div className="space-y-4">
          {admissions.map((adm) => (
            <div key={adm.id} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 animate-in fade-in slide-in-from-top-2">
              <div className="w-10 h-10 rounded-full bg-rose-600/20 flex items-center justify-center text-rose-500 font-black italic shadow-inner text-xs">#{adm.id}</div>
              <div className="flex-1">
                <p className="text-xs text-white font-black uppercase tracking-[0.2em]">{adm.phone}</p>
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{adm.time}</p>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        <Pricing onJoin={openPayment} />
      </section>

      <footer className="py-20 bg-black border-t border-white/5 text-center px-8 pb-32">
        <div className="flex flex-col items-center gap-5 mb-10">
          <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg shadow-rose-600/20">N</div>
          <div>
            <span className="text-lg font-black tracking-tighter uppercase italic block">NIASS CLUB</span>
            <span className="text-[9px] text-gray-500 font-black uppercase tracking-[0.4em]">YAOUNDÉ • DOUALA • KRIBI</span>
          </div>
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-600 font-bold leading-relaxed mb-8">ACCÈS RÉSERVÉ AUX ADULTES (21+)<br/>&copy; 2025 NIASS CLUB CAMEROUN.</p>
        <div className="flex justify-center gap-8 opacity-30 grayscale items-center invert">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/af/MTN_Logo.svg" alt="MTN" className="h-6" />
        </div>
      </footer>

      {isPaymentModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/98 backdrop-blur-3xl" onClick={() => setIsPaymentModalOpen(false)}></div>
          <div className="relative w-full max-w-[450px] bg-[#080808] border-t border-white/10 rounded-t-[3.5rem] p-8 pb-14 overflow-y-auto max-h-[95vh] shadow-[0_-20px_80px_rgba(0,0,0,0.8)] animate-in slide-in-from-bottom-full duration-500 ease-out">
            <button onClick={() => setIsPaymentModalOpen(false)} className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 active:bg-white/10 transition-colors shadow-inner">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {paymentStatus === 'success' ? (
              <div className="text-center py-14 px-4">
                <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border border-green-500/20 shadow-[0_0_50px_rgba(34,197,94,0.1)]">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-3xl font-black mb-6 italic uppercase tracking-tighter text-white">ADMISSION VALIDÉE</h3>
                <p className="text-gray-400 text-base leading-relaxed mb-12 font-medium">Gladys Laure a reçu votre demande avec l'ID <b>#{currentPaymentId - 1}</b>. Vous serez ajouté au groupe <b>Free Niass</b> sur WhatsApp d'ici quelques minutes.</p>
                <button onClick={() => setIsPaymentModalOpen(false)} className="w-full py-6 bg-white text-black font-black rounded-[2rem] uppercase text-xs tracking-[0.3em] shadow-2xl active:scale-95 transition-transform">RETOUR AU SITE</button>
              </div>
            ) : paymentStatus === 'confirming' ? (
              <div className="py-8 px-4 text-center">
                <div className="w-20 h-20 bg-amber-500/10 text-amber-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-amber-500/20">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                </div>
                <h3 className="text-2xl font-black mb-6 italic uppercase tracking-tighter text-white">VALIDATION FINALE</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-10 font-medium italic">Confirmez-vous avoir effectué le dépôt de 2000 FCFA pour l'ID <b>#{currentPaymentId}</b> ?</p>
                
                <div className="bg-rose-600 p-6 rounded-[2rem] border-2 border-rose-800 mb-10 shadow-lg shadow-rose-600/10 text-center">
                   <p className="text-[12px] text-white font-black uppercase tracking-[0.3em] mb-2 underline decoration-white/20">ATTENTION !</p>
                   <p className="text-[13px] text-white font-black leading-tight uppercase italic px-4">
                      FAIL TO PAY YOU SHALL NOT BE ADDED. TOUT FAUX SIGNALEMENT SERA BANNI.
                   </p>
                </div>

                <div className="flex flex-col gap-4">
                  <button onClick={finalValidation} className="w-full py-6 bg-rose-600 text-white font-black uppercase tracking-[0.2em] rounded-[2rem] shadow-2xl shadow-rose-600/40 text-xs h-18 border-b-4 border-rose-800 active:scale-95 transition-all">J'AI EFFECTUÉ LE PAIEMENT</button>
                  <button onClick={() => setPaymentStatus('idle')} className="w-full py-4 text-gray-600 font-black uppercase tracking-[0.2em] text-[10px] hover:text-gray-400 transition-colors">REVOIR MES INFORMATIONS</button>
                </div>
              </div>
            ) : paymentStatus === 'submitting' ? (
              <div className="py-24 text-center">
                 <div className="w-16 h-16 border-4 border-rose-600/30 border-t-rose-600 rounded-full animate-spin mx-auto mb-8"></div>
                 <p className="text-white font-black uppercase tracking-widest italic animate-pulse">Vérification par la machine...</p>
              </div>
            ) : (
              <div className="mt-6">
                <div className="mb-10 text-center">
                  <h3 className="text-3xl font-black italic tracking-tighter mb-3 uppercase text-white">Admission <span className="text-rose-500">VIP</span></h3>
                  <div className="h-1.5 w-16 bg-rose-600 mx-auto rounded-full"></div>
                </div>
                
                <div className="space-y-8">
                  <div className="bg-rose-600 p-8 rounded-[2.5rem] shadow-2xl shadow-rose-600/20 space-y-6">
                    <div className="flex justify-between items-center border-b border-white/20 pb-4">
                      <span className="text-white/80 text-[11px] font-black uppercase tracking-widest italic">Étape 1: Dépôt MTN</span>
                      <span className="text-white text-[11px] font-black bg-black/20 px-4 py-1.5 rounded-xl border border-white/10 uppercase tracking-widest">MOMO</span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-white/70 text-[10px] font-black uppercase tracking-widest">Montant</p>
                      <p className="text-4xl font-black text-white italic tracking-tighter">2000 FCFA</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-white/70 text-[10px] font-black uppercase tracking-widest">Numéro Gladys Laure</p>
                      <p className="text-4xl font-black text-white select-all italic tracking-tighter underline decoration-black/30 underline-offset-8">673350886</p>
                    </div>
                  </div>

                  <form onSubmit={handleInitialSubmit} className="space-y-8">
                    <div className="space-y-3">
                      <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-500 ml-2 italic">ID de Paiement (Attribué)</label>
                      <div className="w-full bg-white/5 border-2 border-white/10 rounded-[2.2rem] px-8 py-6 text-rose-500 text-3xl font-black italic tracking-tighter flex items-center justify-between shadow-inner select-none pointer-events-none opacity-80">
                         <span>#{currentPaymentId}</span>
                         <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest italic border border-gray-800 px-3 py-1 rounded-lg">VERROUILLÉ</span>
                      </div>
                      <p className="text-[9px] text-gray-600 font-bold uppercase tracking-wider mt-2 ml-2 leading-relaxed italic">ID automatique non modifiable pour votre sécurité.</p>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-500 ml-2 italic">Votre Numéro WhatsApp</label>
                      <input 
                        required 
                        type="tel" 
                        value={whatsappNumber} 
                        onChange={(e) => setWhatsappNumber(e.target.value)} 
                        placeholder="Ex: 6XXXXXXXX" 
                        className="w-full bg-white/5 border-2 border-white/5 rounded-[2.2rem] px-8 py-6 text-white focus:outline-none focus:border-rose-500 focus:bg-white/10 transition-all text-base font-bold h-18 shadow-inner" 
                      />
                      <p className="text-[10px] text-gray-500 font-bold italic mt-2 ml-2 leading-relaxed">
                        Ce numéro et l'ID <b>#{currentPaymentId}</b> serviront à vous envoyer votre invitation dans le groupe <b>Free Niass</b>.
                      </p>
                    </div>

                    <button type="submit" className="w-full py-6 bg-rose-600 text-white font-black uppercase tracking-[0.3em] rounded-[2.2rem] shadow-2xl shadow-rose-600/30 h-20 text-sm border-b-4 border-rose-800 active:scale-95 transition-all">PROCÉDER À L'ADMISSION</button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
