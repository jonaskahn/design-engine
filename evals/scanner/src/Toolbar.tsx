import { Funnel, DownloadSimple, Trash, Gear, Check, House, MagnifyingGlass, User } from "@phosphor-icons/react";

// fixture: icon controls (UX-F4), a second icon set beside Lucide (mixed-icon-sets), icon-only bottom nav (UX-H13)
export function Toolbar({ onFilter, onSort, t }) {
  return (
    <div className="toolbar">
      <button className="tool" onClick={onFilter}><Funnel size={20} /></button>
      <button className="tool" aria-label="Export CSV" title="Export CSV"><DownloadSimple size={20} /></button>
      <button className="tool"><Trash size={20} /> Delete</button>
      <button className="tool" onClick={onSort}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12M6 10h8M8 14h4" /></svg>
      </button>
      <button className="tool"><Gear size={20} /><span className="sr-only">Settings</span></button>
      <button className="tool">{t("save")}<Check size={20} /></button>
    </div>
  );
}

export function BottomNav() {
  return (
    <nav className="bottom-nav">
      <a href="/" aria-label="Home"><House size={24} /></a>
      <a href="/search" aria-label="Search"><MagnifyingGlass size={24} /></a>
      <a href="/me" aria-label="Profile"><User size={24} /></a>
    </nav>
  );
}

export function LabeledNav() {
  return (
    <nav className="bottom-nav">
      <a href="/"><House size={24} /><span>Home</span></a>
      <a href="/search"><MagnifyingGlass size={24} /><span>Search</span></a>
      <a href="/me"><User size={24} /><span>Profile</span></a>
    </nav>
  );
}
