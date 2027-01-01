// Lo propio de la app instalada: funcionar sin internet, no apagar la pantalla y reponerse si el celular cierra los gráficos.
{
  // En algunos iPhone la app instalada recibe una pantalla más corta que la real y abajo queda una franja negra: se estira hasta el borde
  const ios = navigator.standalone === true, real = Object.getOwnPropertyDescriptor(window, 'innerHeight')?.get; if (ios && real) {
    const falta = () => { const h = real.call(window), d = innerWidth < h ? screen.height - h : 0; return d > 15 && d < 80 ? d : 0; }; let g = -1;
    const st = document.createElement('style'); st.textContent = 'html{min-height:calc(100% + env(safe-area-inset-top))}html #view{height:calc(100% + var(--gap,0px))}html #sheet,html #home{bottom:calc(0px - var(--gap,0px))}.corta #dock{bottom:10px}'; document.head.append(st);
    try { Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => real.call(window) + Math.max(0, g) }); } catch { }
    const mide = () => { const d = falta(); if (d === g) return; g = d; document.documentElement.style.setProperty('--gap', d + 'px'); document.documentElement.classList.toggle('corta', d > 0); dispatchEvent(new Event('resize')); }; mide(); addEventListener('resize', mide); setTimeout(mide, 400); setTimeout(mide, 2000);
  }
  const aviso = t => { const f = document.getElementById('feed'); if (!f) return; const e = document.createElement('div'); e.className = 'msg'; e.textContent = t; e.setAttribute('role', 'status'); e.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 70px);transform:translateX(-50%);z-index:60;background:rgba(19,33,36,.95);padding:10px 16px;border-radius:16px;max-width:300px;text-align:center'; document.body.append(e); setTimeout(() => e.remove(), 6000); };
  if ('serviceWorker' in navigator) {
    const antes = !!navigator.serviceWorker.controller; let dicho = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (dicho) return; dicho = true; aviso(antes ? 'Hay una versión nueva. Cerrá la app y volvé a abrirla para verla' : 'Listo: ya podés jugar sin internet'); });
    navigator.serviceWorker.register('sw.js').then(r => addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => { }); })).catch(() => { });
  }
  navigator.storage?.persist?.().catch(() => { });
  let luz = null; const prender = async () => { if (document.hidden || luz && !luz.released) return; try { luz = await navigator.wakeLock.request('screen'); } catch { } };
  addEventListener('visibilitychange', prender); addEventListener('pointerup', prender);
  const lienzo = document.querySelector('canvas'); lienzo?.addEventListener('webglcontextlost', () => { dispatchEvent(new Event('pagehide')); const ir = () => { if (!document.hidden) location.reload(); }; setTimeout(ir, 300); addEventListener('visibilitychange', ir); });
}
