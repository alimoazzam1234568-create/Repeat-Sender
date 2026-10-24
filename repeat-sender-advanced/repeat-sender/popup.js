const $ = id => document.getElementById(id);
let poller;
const setStatus = (text, active=false) => { $("status").textContent = text; $("dot").classList.toggle("active", active); };
async function tab() { const [t] = await chrome.tabs.query({active:true,currentWindow:true}); return t; }
async function send(message) {
  const t = await tab();
  if (!t?.id) { setStatus("No active tab found."); return null; }
  try { return await chrome.tabs.sendMessage(t.id,message); }
  catch { setStatus("This page is not supported. Open a supported chat and reload the page."); return null; }
}
$("start").addEventListener("click", async () => {
  const message = $("msg").value;
  const count = Math.min(1000, Math.max(1, parseInt($("count").value,10) || 1));
  const delay = Math.min(3600, Math.max(1, parseFloat($("delay").value) || 1));
  if (!message.trim()) return setStatus("Enter a message before starting.");
  if (!confirm(`Send this message ${count} time${count===1?'':'s'} with a ${delay}s interval?

Check that the intended conversation is open.`)) return;
  const r = await send({type:"start",message,count,delay});
  if (r) setStatus(r.error || `Started: 0 / ${count}`, !r.error);
});
$("stop").addEventListener("click", async () => { const r = await send({type:"stop"}); if (r) setStatus("Stopped. No further messages will be scheduled."); });
async function updateStatus(){
  const r = await send({type:"status"});
  if (!r) return;
  if (r.running) setStatus(`Sending… ${r.sent} / ${r.total}`,true);
  else if (r.total && r.sent >= r.total) setStatus(`Complete · ${r.sent} / ${r.total} messages sent.`);
}
poller = setInterval(updateStatus,1000);
