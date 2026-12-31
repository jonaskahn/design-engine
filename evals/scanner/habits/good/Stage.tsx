export const Stage = () => (
  <main>
    <h1 className="text-5xl">Which <span className="sr-only">late</span> orders?</h1>
    <Modal><div className="absolute inset-0 bg-black/60" onClick={close} /></Modal>
    <img src="/tray.jpg" alt="A tray of rolls" /><p className="bg-white/90">Fresh at six</p>
    <p>Not a theater ticket: a table at seven.</p>
  </main>
);
