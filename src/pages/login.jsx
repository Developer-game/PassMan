import { loginWithGoogle } from "../auth/googleAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            await loginWithGoogle();
            window.dispatchEvent(new Event("auth-change"));
        } catch (err) {
            console.error(err);
        }
        navigate("/dashboard");
    };

    return (
        <div className=" min-h-screen bg-[#050508] text-slate-200 flex items-center justify-center p-6 overflow-hidden font-sans relative">

            {/* Dynamic Background Elements */}
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]"></div>

            {/* Main Container */}
            <div className="max-w-5xl w-full grid md:grid-cols-2 bg-[#0a0a0f]/80 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl shadow-2xl">

                {/* Left Side: Brand & Details */}
                <div className="p-12 flex flex-col justify-between bg-gradient-to-b from-purple-900/20 to-transparent border-r border-white/5">
                    <div>
                        <div className="flex items-center gap-3 mb-10">
                            <div className="h-8 w-8 bg-indigo-500 rounded-sm shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
                            <h1 className="text-3xl font-bold tracking-tight text-white">
                                PassMan<span className="text-indigo-400">/&gt;</span>
                            </h1>
                        </div>

                        <h2 className="text-4xl font-extrabold text-white leading-tight mb-6">
                            The last password <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-900">
                                you'll ever remember.
                            </span>
                        </h2>

                        <ul className="space-y-6">
                            {[
                                { title: "Local-First Storage", desc: "Your data never leaves your hardware." },
                                { title: "Zero-Knowledge", desc: "We can't see your data, even if we wanted to." },
                                { title: "Open Source Core", desc: "Trusted by security experts." }
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4">
                                    <div className="mt-1 h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]"></div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm uppercase tracking-wider">{item.title}</h4>
                                        <p className="text-slate-400 text-sm">{item.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="pt-8 mt-8 border-t border-white/5 text-[10px] text-slate-500 tracking-[0.3em] uppercase">
                        Secured by AES-256-GCM
                    </div>
                </div>

                {/* Right Side: Simple Login Action */}
                <div className="flex flex-col items-center justify-center p-12 bg-black/40 relative">
                    <div className="text-center mb-10">
                        <h3 className="text-2xl font-semibold text-white mb-2">Welcome</h3>
                        <p className="text-slate-400">Unlock your vault to continue</p>
                    </div>

                    <button
                        onClick={handleLogin}
                        className="w-full max-w-xs group relative flex items-center justify-center gap-4 bg-[#12121a] border border-white/10 text-white font-medium py-4 px-6 rounded-2xl transition-all duration-300 hover:border-purple-500/50 hover:bg-[#1a1a25] active:scale-95 overflow-hidden"
                    >
                        {/* Subtle internal glow on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        <img
                            src="https://developers.google.com/identity/images/g-logo.png"
                            alt="Google"
                            className="w-5 h-5 relative z-10 rounded-2xl"
                        />
                        <span className="relative z-10">Sign in with Google</span>
                    </button>

                    <p className="mt-8 text-xs text-slate-500 text-center max-w-[200px]">
                        PassMan uses hardware-level encryption to keep your login safe.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
