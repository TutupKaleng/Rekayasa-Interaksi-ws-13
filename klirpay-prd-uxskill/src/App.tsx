import { useEffect, useState } from 'react'
import { CFG, Tx, TxType, State, load, save, rp, feeFor, uid, trxNo, validate, initial } from './lib/wallet'

type Screen = 'home' | 'form' | 'confirm' | 'pin' | 'status' | 'proof' | 'history'
const LABEL = { processing: 'Diproses', success: 'Berhasil', failed: 'Gagal' } as const
const name = (t: Tx) => t.counterparty.split(',')[0]
const kind = (t: Tx) => (t.type === 'transfer' ? 'Kirim Uang' : 'Isi Saldo')
const totalLabel = (t: TxType) => (t === 'transfer' ? 'Total potongan' : 'Total isi saldo')

// UX Skill 3.1: status = teks + warna + ikon
const Icon = ({ s }: { s: Tx['status'] }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {s === 'success' ? <path d="M5 13l4 4L19 7" /> : s === 'failed' ? <path d="M6 6l12 12M18 6L6 18" /> : <circle cx="12" cy="12" r="8" strokeDasharray="30 20" />}
  </svg>
)
const Badge = ({ s }: { s: Tx['status'] }) => <span className={'badge ' + s}><Icon s={s} /> {LABEL[s]}</span>
const Row = ({ a, b, strong }: { a: string; b: string; strong?: boolean }) => (
  <div className={'row' + (strong ? ' strong' : '')}><span>{a}</span><span>{b}</span></div>
)

export default function App() {
  const [st, setSt] = useState<State>(load)
  const [screen, setScreen] = useState<Screen>('home')
  const [type, setType] = useState<TxType>('transfer')
  const [to, setTo] = useState('Rina Putri, 0812-3456-7890')
  const [amount, setAmount] = useState(0)
  const [err, setErr] = useState('')
  const [pin, setPin] = useState('')
  const [cur, setCur] = useState<string | null>(null)
  const [banner, setBanner] = useState<{ msg: string; txId: string } | null>(null)
  const [toast, setToast] = useState('')

  useEffect(() => save(st), [st])
  const fee = feeFor(type, st.quota)
  const total = type === 'transfer' ? amount + fee : amount
  const tx = st.txs.find(t => t.id === cur)
  const pending = st.txs.find(t => t.status === 'processing')

  // Pindahkan fokus ke judul layar setiap pindah layar (aksesibilitas)
  useEffect(() => { document.querySelector<HTMLElement>('h1')?.focus() }, [screen])

  // Selesaikan transaksi yang diproses (simulasi) + kirim notifikasi (UX Skill 3.3)
  useEffect(() => {
    if (!pending) return
    const h = setTimeout(() => {
      const ok = !pending.willFail
      const who = pending.type === 'transfer' ? `Transfer ${rp(pending.amount)} ke ${name(pending)}` : `Isi saldo ${rp(pending.amount)}`
      const message = ok ? `${who} berhasil.` : `${who} gagal. Saldo tidak berkurang. Coba lagi atau ubah data.`
      setSt(s => ({
        ...s,
        balance: ok ? s.balance + (pending.type === 'topup' ? pending.amount : -pending.total) : s.balance,
        quota: ok && pending.type === 'transfer' && pending.fee === 0 ? s.quota - 1 : s.quota,
        txs: s.txs.map(t => (t.id === pending.id ? { ...t, status: ok ? 'success' : 'failed', completedAt: Date.now() } : t)),
        notifs: [{ id: uid(), txId: pending.id, message, createdAt: Date.now() }, ...s.notifs],
      }))
      setBanner({ msg: message, txId: pending.id })
    }, CFG.processMs)
    return () => clearTimeout(h)
  }, [pending?.id])

  // Notifikasi tampil minimal 3 detik (dipakai 7 detik) dan tetap tercatat di riwayat
  useEffect(() => {
    if (!banner) return
    const h = setTimeout(() => setBanner(null), 7000)
    return () => clearTimeout(h)
  }, [banner])

  const start = (t: TxType) => { setType(t); setAmount(0); setErr(''); setScreen('form') }
  const next = () => {
    const e = validate(type, to, amount, st.balance, fee)
    setErr(e)
    if (e) { document.getElementById(type === 'transfer' && !to.trim() ? 'to' : 'amt')?.focus(); return }
    setScreen('confirm')
  }
  const submit = () => {
    const id = uid()
    const t: Tx = { id, no: trxNo(st.txs.length + 1), type, counterparty: type === 'transfer' ? to : 'Isi saldo (simulasi)', amount, fee, total, status: 'processing', willFail: st.failMode, createdAt: Date.now() }
    setSt(s => ({ ...s, txs: [t, ...s.txs] })); setCur(id); setPin(''); setScreen('status')
  }
  const key = (k: string) => {
    const p = k === 'Hapus' ? pin.slice(0, -1) : (pin + k).slice(0, 6)
    setPin(p)
    if (p.length === 6 && k !== 'Hapus') setTimeout(submit, 200)
  }
  // PIN juga bisa diisi lewat keyboard fisik
  useEffect(() => {
    if (screen !== 'pin') return
    const h = (e: KeyboardEvent) => { if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('Hapus') }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [screen, pin])

  const say = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2500) }
  const share = async () => {
    if (!tx) return
    const text = `Bukti transaksi ${tx.no}: ${kind(tx)} ${rp(tx.amount)}, status ${LABEL[tx.status]}.`
    try { if (navigator.share) await navigator.share({ text }); else await navigator.clipboard.writeText(text); say('Bukti transaksi siap dibagikan.') }
    catch { say('Bukti belum bisa dibagikan. Coba lagi.') }
  }
  const open = (id: string) => { setCur(id); setScreen('proof'); setBanner(null) }
  const Back = ({ to: s }: { to: Screen }) => <button className="back" onClick={() => setScreen(s)} aria-label="Kembali">←</button>

  return (
    <main className="app">
      {banner && <button className="banner" role="status" onClick={() => open(banner.txId)}>{banner.msg} <u>Lihat bukti transaksi</u></button>}

      {screen === 'home' && <>
        <header><h1 tabIndex={-1}>KlirPay</h1></header>
        <div className="content">
          <nav className="menu" aria-label="Menu transaksi">
            <button className="btn pri" onClick={() => start('transfer')}>Kirim Uang</button>
            <button className="btn" onClick={() => start('topup')}>Isi Saldo</button>
            <button className="btn" onClick={() => setScreen('history')}>Riwayat</button>
          </nav>
          <section className="card"><p className="muted">Saldo KlirPay</p><p className="big">{rp(st.balance)}</p><p className="muted">Kuota gratis admin: sisa {st.quota} dari {CFG.freeQuota}</p></section>
          {st.txs[0] && <section className="card"><p className="muted">Transaksi terakhir</p>
            <button className="link" onClick={() => open(st.txs[0].id)}>
              <Row a={st.txs[0].type === 'transfer' ? `Kirim ke ${name(st.txs[0])}` : 'Isi Saldo'} b={rp(st.txs[0].amount)} />
              <Badge s={st.txs[0].status} />
            </button></section>}
          <details className="sim"><summary>Pengaturan simulasi</summary>
            <label className="check"><input type="checkbox" checked={st.failMode} onChange={e => setSt(s => ({ ...s, failMode: e.target.checked }))} /> Buat transaksi berikutnya gagal</label>
            <button className="btn sec" onClick={() => { if (confirm('Reset semua data simulasi?')) { setSt(initial()); setCur(null) } }}>Reset data simulasi</button>
          </details>
        </div>
      </>}

      {screen === 'form' && <>
        <header><Back to="home" /><h1 tabIndex={-1}>{type === 'transfer' ? 'Kirim Uang' : 'Isi Saldo'}</h1></header>
        <div className="content">
          {type === 'transfer' && <div><label htmlFor="to">Penerima</label><input id="to" value={to} aria-invalid={!!err && !to.trim()} onChange={e => setTo(e.target.value)} /></div>}
          <div><label htmlFor="amt">Nominal (Rp)</label>
            <input id="amt" inputMode="numeric" placeholder="Masukkan nominal" value={amount ? amount.toLocaleString('id-ID') : ''} aria-invalid={!!err && !!to.trim()} aria-describedby="err"
              onChange={e => { setAmount(parseInt(e.target.value.replace(/\D/g, ''), 10) || 0); setErr('') }} />
            {err && <p id="err" className="err" role="alert">{err}</p>}
          </div>
          <div className="chips" role="group" aria-label="Nominal cepat">{[25000, 50000, 100000].map(n => <button key={n} className="chip" onClick={() => { setAmount(n); setErr('') }}>{n.toLocaleString('id-ID')}</button>)}</div>
        </div>
        <div className="actions"><button className="btn pri" onClick={next}>Lanjut</button></div>
      </>}

      {screen === 'confirm' && <>
        <header><Back to="form" /><h1 tabIndex={-1}>Konfirmasi</h1></header>
        <div className="content">
          <section className="card">
            {type === 'transfer' && <Row a="Penerima" b={to.split(',')[0]} />}
            <Row a="Nominal" b={rp(amount)} />
            <Row a="Biaya admin" b={fee === 0 && type === 'transfer' ? 'Rp 0 (memakai kuota gratis)' : rp(fee)} />
            {type === 'transfer' && <Row a="Sisa kuota gratis admin" b={`${Math.max(st.quota - (fee === 0 ? 1 : 0), 0)} dari ${CFG.freeQuota}`} />}
            <Row a={totalLabel(type)} b={rp(total)} strong />
          </section>
          <p className="muted">Saldo setelah transaksi: {rp(type === 'transfer' ? st.balance - total : st.balance + amount)}</p>
        </div>
        <div className="actions">
          <button className="btn pri" onClick={() => { setPin(''); setScreen('pin') }}>Konfirmasi dan masukkan PIN</button>
          <button className="btn sec" onClick={() => setScreen('form')}>Ubah data</button>
        </div>
      </>}

      {screen === 'pin' && <>
        <header><Back to="confirm" /><h1 tabIndex={-1}>Masukkan PIN</h1></header>
        <div className="content">
          <p className="muted center">Masukkan 6 digit PIN (simulasi, angka apa saja)</p>
          <div className="dots" role="img" aria-label={`${pin.length} dari 6 digit terisi`}>{[0, 1, 2, 3, 4, 5].map(i => <span key={i} className={'dot' + (i < pin.length ? ' f' : '')} />)}</div>
        </div>
        <div className="keys">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'Hapus'].map((k, i) => k ? <button key={i} className="key" onClick={() => key(k)}>{k}</button> : <span key={i} />)}</div>
      </>}

      {screen === 'status' && tx && <>
        <header><h1 tabIndex={-1}>Status transaksi</h1></header>
        <div className="content">
          <section className={'card statusbox ' + tx.status} role="status" aria-live="polite">
            <div className="bigstatus"><Icon s={tx.status} /> {LABEL[tx.status]}</div>
            <p>{tx.status === 'processing' ? 'Biasanya selesai kurang dari satu menit.'
              : tx.status === 'success' ? (tx.type === 'transfer' ? `Uang sudah terkirim ke ${name(tx)}.` : 'Saldo sudah bertambah.')
              : 'Saldo tidak berkurang. Coba lagi atau ubah data.'}</p>
          </section>
          <section className="card"><Row a="Jenis" b={kind(tx)} /><Row a={totalLabel(tx.type)} b={rp(tx.total)} strong /></section>
          {tx.status === 'processing' && <p className="muted">Bukti transaksi tersedia setelah transaksi selesai. Kamu boleh kembali ke beranda, hasilnya akan diberitahukan.</p>}
        </div>
        <div className="actions">
          {tx.status === 'success' && <button className="btn pri" onClick={() => setScreen('proof')}>Lihat bukti transaksi</button>}
          {tx.status === 'failed' && <>
            <button className="btn pri" onClick={() => { setPin(''); setScreen('confirm') }}>Coba lagi</button>
            <button className="btn sec" onClick={() => setScreen('form')}>Ubah data</button>
          </>}
          <button className="btn sec" onClick={() => setScreen('home')}>Kembali ke beranda</button>
        </div>
      </>}

      {screen === 'proof' && tx && <>
        <header><Back to="history" /><h1 tabIndex={-1}>Bukti transaksi</h1></header>
        <div className="content">
          <section className="card">
            <div className="row strong"><span>Status</span><Badge s={tx.status} /></div>
            <Row a="No. transaksi" b={tx.no} />
            <Row a="Waktu" b={new Date(tx.createdAt).toLocaleString('id-ID')} />
            <Row a={tx.type === 'transfer' ? 'Penerima' : 'Jenis'} b={tx.type === 'transfer' ? name(tx) : 'Isi Saldo'} />
            <Row a="Nominal" b={rp(tx.amount)} />
            <Row a="Biaya admin" b={rp(tx.fee)} />
            <Row a={totalLabel(tx.type)} b={rp(tx.total)} strong />
          </section>
        </div>
        <div className="actions">
          <button className="btn pri" onClick={() => setScreen('home')}>Selesai</button>
          <button className="btn sec" onClick={share}>Bagikan bukti</button>
        </div>
      </>}

      {screen === 'history' && <>
        <header><Back to="home" /><h1 tabIndex={-1}>Riwayat</h1></header>
        <div className="content">
          {st.txs.length === 0 && <p className="muted">Belum ada transaksi. Mulai dengan Isi Saldo atau Kirim Uang.</p>}
          {st.txs.map(t => (
            <button key={t.id} className="card link" onClick={() => open(t.id)}>
              <Row a={t.type === 'transfer' ? `Kirim ke ${name(t)}` : 'Isi Saldo'} b={rp(t.amount)} />
              <Badge s={t.status} />
              <span className="muted"> {new Date(t.createdAt).toLocaleString('id-ID')}</span>
              {st.notifs.find(n => n.txId === t.id) && <span className="muted block">{st.notifs.find(n => n.txId === t.id)!.message}</span>}
            </button>
          ))}
        </div>
      </>}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  )
}
