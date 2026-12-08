(function() { "use strict"; let t = null;
  self.onmessage = s => { s.ports[0] && (t = s.ports[0]) }, setInterval(() => { try { t?.postMessage(Date.now()) } catch {} }, 1e3) })();
