
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Fingerprint, Lock, Mail, ArrowRight, CheckCircle, ShieldCheck, Rocket } from 'lucide-react';
import { Alert } from '@/components/ui/Alert';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('j.smith@nasa.vibe.com');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Biometric states
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanSuccess, setScanSuccess] = useState(false);

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API check
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 800);
  };

  const handleBiometricScan = () => {
    if (isScanning || scanSuccess) return;
    
    setIsScanning(true);
    setScanProgress(0);

    // Simulate scanning progress
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30); // 30ms * 50 steps = 1.5s approx
  };

  // Watch for scan completion
  useEffect(() => {
    if (scanProgress === 100) {
      setIsScanning(false);
      setScanSuccess(true);
      
      // Redirect after success animation
      setTimeout(() => {
        navigate('/');
      }, 1500);
    }
  }, [scanProgress, navigate]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center relative overflow-hidden rounded-2xl bg-slate-950 border border-slate-800">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        {/* Stars */}
        <div className="absolute top-10 right-20 w-1 h-1 bg-white rounded-full opacity-60"></div>
        <div className="absolute bottom-20 left-20 w-1.5 h-1.5 bg-white rounded-full opacity-40"></div>
        <div className="absolute top-1/2 left-10 w-1 h-1 bg-white rounded-full opacity-80"></div>
      </div>

      <div className="relative z-10 w-full max-w-md p-4">
        
        {/* Step 1: Credentials */}
        {step === 1 && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
                <Rocket className="text-white w-8 h-8" />
              </div>
              <h1 className="text-2xl font-display font-bold text-white mb-2">Mission Control</h1>
              <p className="text-slate-400">Secure Access Terminal</p>
            </div>

            <Card className="backdrop-blur-xl bg-white/5 border-white/10 shadow-2xl">
              <form onSubmit={handleCredentialsSubmit} className="space-y-6">
                <Input 
                  label="Mission ID / Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={<Mail size={18} />} 
                  placeholder="name@nasa.vibe.com"
                  className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500"
                />
                <Input 
                  label="Passcode" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock size={18} />} 
                  placeholder="••••••••"
                  className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500"
                />
                
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/25 h-12 text-base"
                  rightIcon={<ArrowRight size={18} />}
                  isLoading={isLoading}
                >
                  Verify Credentials
                </Button>
              </form>
            </Card>
            
            <p className="text-center mt-6 text-xs text-slate-500 uppercase tracking-widest">
              Authorized Personnel Only
            </p>
          </div>
        )}

        {/* Step 2: Biometrics */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/50 border border-slate-700 mb-4 relative">
                <ShieldCheck className={`w-8 h-8 transition-colors ${scanSuccess ? 'text-emerald-400' : 'text-slate-400'}`} />
                {scanSuccess && <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full animate-ping"></span>}
              </div>
              <h1 className="text-2xl font-display font-bold text-white mb-2">Biometric Verification</h1>
              <p className="text-slate-400">Identity confirmation required</p>
            </div>

            <Card className="backdrop-blur-xl bg-white/5 border-white/10 shadow-2xl relative overflow-hidden">
               {scanSuccess && (
                 <div className="absolute inset-0 bg-emerald-500/10 z-0 flex items-center justify-center animate-in fade-in duration-300">
                    <CheckCircle className="text-emerald-500 w-32 h-32 opacity-20" />
                 </div>
               )}

               <div className="relative z-10 flex flex-col items-center py-8 space-y-8">
                  
                  {/* Fingerprint Scanner Area */}
                  <div 
                    className={`
                      relative w-32 h-32 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-300
                      ${isScanning 
                        ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_30px_rgba(99,102,241,0.3)]' 
                        : scanSuccess
                          ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_30px_rgba(16,185,129,0.3)]'
                          : 'border-slate-700 hover:border-indigo-500/50 hover:bg-white/5'
                      }
                    `}
                    onMouseDown={handleBiometricScan}
                    // For mobile
                    onTouchStart={handleBiometricScan}
                  >
                     {/* Scanning Line */}
                     {isScanning && (
                       <div 
                         className="absolute w-full h-1 bg-indigo-400 shadow-[0_0_10px_#818cf8] top-0 left-0 animate-[scan_1.5s_linear_infinite]"
                         style={{ opacity: 0.8 }}
                       />
                     )}

                     <Fingerprint 
                       className={`
                         w-16 h-16 transition-all duration-500
                         ${isScanning ? 'text-indigo-400 opacity-80' : scanSuccess ? 'text-emerald-400 scale-110' : 'text-slate-500'}
                       `} 
                       strokeWidth={1}
                     />
                  </div>

                  <div className="w-full px-8 space-y-2 text-center">
                     <p className={`text-sm font-medium transition-colors ${scanSuccess ? 'text-emerald-400' : 'text-slate-300'}`}>
                        {scanSuccess 
                          ? 'Access Granted' 
                          : isScanning 
                            ? 'Scanning...' 
                            : 'Tap sensor to verify'
                        }
                     </p>
                     
                     {/* Progress Bar for Scan */}
                     <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-100 ease-linear ${scanSuccess ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                          style={{ width: `${scanProgress}%` }}
                        ></div>
                     </div>
                  </div>

                  {!scanSuccess && !isScanning && (
                    <div className="text-xs text-slate-500">
                       Hold to scan fingerprint
                    </div>
                  )}

                  {scanSuccess && (
                     <Alert 
                       title="Redirecting to Dashboard..." 
                       variant="success" 
                       className="w-full !bg-emerald-500/10 !border-emerald-500/20 !text-emerald-200"
                     />
                  )}
               </div>
            </Card>
            
            <div className="text-center mt-6">
               <button 
                 onClick={() => setStep(1)}
                 className="text-xs text-slate-500 hover:text-white transition-colors underline decoration-slate-700 underline-offset-4"
               >
                 Back to Passcode
               </button>
            </div>
          </div>
        )}

      </div>
      
      <style>{`
        @keyframes scan {
          0% { top: 10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 90%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};
