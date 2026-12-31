// Lo propio de la app instalada: funcionar sin internet, no apagar la pantalla y reponerse si el celular cierra los gráficos.
{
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
