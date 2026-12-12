import { Sparkles, Zap, ShieldCheck, BarChart3 } from "lucide-react";
export default function Landing() {
  return (
    <main className="font-[Inter]">
      <section className="py-24 text-center">
        <span className="uppercase tracking-widest text-xs">New</span>
        <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">Supercharge your workflow</h1>
        <p>Not a tool. A platform. Seamless collaboration for modern teams.</p>
        <a className="rounded-full">Get started</a>
        <div className="absolute blur-3xl bg-purple-500/30" />
      </section>
      <section className="py-24"><span className="uppercase tracking-wide">Features</span>
        <div className="rounded-2xl shadow-lg border-l-4 border-teal-500 p-6">🚀 Fast</div>
        <div className="rounded-2xl shadow-lg p-6">⚡ Faster</div>
        <div className="rounded-2xl shadow-xl p-6 hover:border-t-2">10x faster builds</div>
      </section>
      <section className="py-24"><span className="uppercase tracking-wider">Proof</span><p>Trusted by 10,000+ teams</p><img src="https://i.pravatar.cc/48" /></section>
      <section className="py-24"><span className="uppercase tracking-widest">FAQ</span><ul className="divide-y divide-gray-200"><li className="border-b-0">x</li></ul></section>
      <nav className="backdrop-blur-md border-x border-t-0" style={{ borderLeft: "3px solid teal", borderTop: 0 }} />
    </main>
  );
}
