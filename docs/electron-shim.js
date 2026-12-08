// Browser shim for the Electron preload bridge (prototype for a web build).
// - listener-style calls (onX / offX / subscribe) return an unsubscribe function
// - everything else resolves to undefined
(function () {
  if (window.electronAPI) return;

  function makeStub(pathSegments) {
    var fn = function () {};
    return new Proxy(fn, {
      get: function (target, prop) {
        if (prop === 'then' || prop === 'toJSON' || prop === Symbol.toPrimitive ||
            prop === Symbol.iterator || prop === 'toString' || prop === 'valueOf') {
          return undefined;
        }
        var segs = pathSegments.concat([String(prop)]);
        var last = segs[segs.length - 1];
        if (/^(on|off|subscribe|unsubscribe)/i.test(last) || /^(on|off)/i.test(segs[segs.length - 2] || '')) {
          return function () { return function () {}; };
        }
        return makeStub(segs);
      },
      apply: function () { return Promise.resolve(undefined); },
      has: function () { return true; },
    });
  }

  window.electronAPI = makeStub([]);
  window.__TW_WEB__ = true;
})();
