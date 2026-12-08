// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------

var koffi = null;
var api = null;
var GW_CHILD = 5;
var GW_HWNDNEXT = 2;
var GA_PARENT = 1;
var GA_ROOT = 2;
var SW_HIDE = 0;
var SW_SHOW = 5;
var SWP_NOZORDER = 4;
var SWP_NOSIZE = 1;
var SWP_NOMOVE = 2;
var SWP_NOACTIVATE = 16;
var SWP_NOSENDCHANGING = 1024;
function load() {
  if (api) return api;
  koffi = require("koffi");
  const k = koffi;
  const user32 = k.load("user32.dll");
  const kernel32 = k.load("kernel32.dll");
  const gdi32 = k.load("gdi32.dll");
  const dwmapi = k.load("dwmapi.dll");
  const RECT = k.struct("RECT", { left: "long", top: "long", right: "long", bottom: "long" });
  const enumProto = k.proto("__stdcall", "TwEnumWindowsProc", "bool", ["void *", "intptr"]);
  const POINT = k.struct("POINT", { x: "long", y: "long" });
  const GUITHREADINFO = k.struct("GUITHREADINFO", {
    cbSize: "uint32",
    flags: "uint32",
    hwndActive: "void *",
    hwndFocus: "void *",
    hwndCapture: "void *",
    hwndMenuOwner: "void *",
    hwndMoveSize: "void *",
    hwndCaret: "void *",
    rcCaret: RECT
  });
  api = {
    SetParent: user32.func("__stdcall", "SetParent", "void *", ["void *", "void *"]),
    ShowWindow: user32.func("__stdcall", "ShowWindow", "bool", ["void *", "int"]),
    SetFocus: user32.func("__stdcall", "SetFocus", "void *", ["void *"]),
    GetWindowThreadProcessId: user32.func("__stdcall", "GetWindowThreadProcessId", "uint32", ["void *", "void *"]),
    GetWindowPidOut: user32.func("__stdcall", "GetWindowThreadProcessId", "uint32", ["void *", k.out(k.pointer("uint32"))]),
    AttachThreadInput: user32.func("__stdcall", "AttachThreadInput", "bool", ["uint32", "uint32", "bool"]),
    GetWindow: user32.func("__stdcall", "GetWindow", "void *", ["void *", "uint32"]),
    IsWindow: user32.func("__stdcall", "IsWindow", "bool", ["void *"]),
    IsWindowVisible: user32.func("__stdcall", "IsWindowVisible", "bool", ["void *"]),
    IsZoomed: user32.func("__stdcall", "IsZoomed", "bool", ["void *"]),
    GetAncestor: user32.func("__stdcall", "GetAncestor", "void *", ["void *", "uint32"]),
    GetWindowRect: user32.func("__stdcall", "GetWindowRect", "bool", ["void *", k.out(k.pointer(RECT))]),
    GetClientRect: user32.func("__stdcall", "GetClientRect", "bool", ["void *", k.out(k.pointer(RECT))]),
    ClientToScreen: user32.func("__stdcall", "ClientToScreen", "bool", ["void *", k.inout(k.pointer(POINT))]),
    SetWindowPos: user32.func("__stdcall", "SetWindowPos", "bool", ["void *", "void *", "int", "int", "int", "int", "uint32"]),
    CreateRectRgn: gdi32.func("__stdcall", "CreateRectRgn", "void *", ["int", "int", "int", "int"]),
    CombineRgn: gdi32.func("__stdcall", "CombineRgn", "int", ["void *", "void *", "void *", "int"]),
    DeleteObject: gdi32.func("__stdcall", "DeleteObject", "bool", ["void *"]),
    SetWindowRgn: user32.func("__stdcall", "SetWindowRgn", "int", ["void *", "void *", "bool"]),
    DwmSetWindowAttribute: dwmapi.func("__stdcall", "DwmSetWindowAttribute", "int32", ["void *", "uint32", "void *", "uint32"]),
    GetWindowTextA: user32.func("__stdcall", "GetWindowTextA", "int", ["void *", k.out(k.pointer("char")), "int"]),
    GetClassNameA: user32.func("__stdcall", "GetClassNameA", "int", ["void *", k.out(k.pointer("char")), "int"]),
    GetCurrentThreadId: kernel32.func("__stdcall", "GetCurrentThreadId", "uint32", []),
    GetForegroundWindow: user32.func("__stdcall", "GetForegroundWindow", "void *", []),
    SetForegroundWindow: user32.func("__stdcall", "SetForegroundWindow", "bool", ["void *"]),
    EnumWindows: user32.func("__stdcall", "EnumWindows", "bool", [k.pointer(enumProto), "intptr"]),
    GetWindowLongPtrA: user32.func("__stdcall", "GetWindowLongPtrA", "intptr", ["void *", "int"]),
    SetWindowLongPtrA: user32.func("__stdcall", "SetWindowLongPtrA", "intptr", ["void *", "int", "intptr"]),
    GetGUIThreadInfo: user32.func("__stdcall", "GetGUIThreadInfo", "bool", ["uint32", k.inout(k.pointer(GUITHREADINFO))]),
    guiThreadInfoSize: k.sizeof(GUITHREADINFO)
  };
  return api;
}
var loadFailure = null;
function nativeLoadError() {
  return loadFailure;
}
function isAvailable() {
  try {
    load();
    loadFailure = null;
    return true;
  } catch (err) {
    loadFailure = err instanceof Error ? err.message || String(err) : String(err);
    return false;
  }
}
function looksLikeMissingRuntime(message) {
  if (!message) return false;
  const m = message.toLowerCase();
  return m.includes("vcruntime140") || m.includes("msvcp140") || m.includes("specified module could not be found") || m.includes("dynamic link library") || m.includes("0xc0000135");
}
function toPtr(hwnd) {
  return hwnd;
}
function toHwnd(ptr) {
  if (typeof ptr === "bigint") return ptr;
  load();
  return koffi.address(ptr);
}
function readText(fn, ptr) {
  const buf = Buffer.alloc(256);
  const n = fn(ptr, buf, 256);
  return n > 0 ? buf.toString("latin1", 0, n) : "";
}
var getClass = (ptr) => readText(load().GetClassNameA, ptr);
var getTitle = (ptr) => readText(load().GetWindowTextA, ptr);
var isWindow = (ptr) => load().IsWindow(ptr);
var isWindowVisible = (ptr) => load().IsWindowVisible(ptr);
var showWindow = (ptr, cmd) => load().ShowWindow(ptr, cmd);
var setParent = (child, parent) => load().SetParent(child, parent);
function windowRect(ptr) {
  const r = {};
  return load().GetWindowRect(ptr, r) ? r : null;
}
function clientRect(ptr) {
  const r = {};
  return load().GetClientRect(ptr, r) ? r : null;
}
function clientSize(ptr) {
  const r = clientRect(ptr);
  return r ? { width: r.right - r.left, height: r.bottom - r.top } : null;
}
function frameInsets(ptr) {
  const wr = windowRect(ptr);
  const cr = clientRect(ptr);
  const origin = { x: 0, y: 0 };
  if (!wr || !cr || !load().ClientToScreen(ptr, origin)) {
    return { left: 0, top: 0, right: 0, bottom: 0 };
  }
  return {
    left: origin.x - wr.left,
    top: origin.y - wr.top,
    right: wr.right - (origin.x + (cr.right - cr.left)),
    bottom: wr.bottom - (origin.y + (cr.bottom - cr.top))
  };
}
function setWindowPos(ptr, x, y, w, h) {
  return load().SetWindowPos(ptr, null, x, y, w, h, SWP_NOZORDER | SWP_NOACTIVATE | SWP_NOSENDCHANGING);
}
var RGN_DIFF = 4;
function clipToContent(ptr, insets, topClip, w, h, fileTab) {
  const a = load();
  const rgn = a.CreateRectRgn(insets.left, topClip, w - insets.right, h - insets.bottom);
  if (fileTab && fileTab.right > insets.left && fileTab.bottom > topClip) {
    const hole = a.CreateRectRgn(insets.left, topClip, fileTab.right, fileTab.bottom);
    a.CombineRgn(rgn, rgn, hole, RGN_DIFF);
    a.DeleteObject(hole);
  }
  a.SetWindowRgn(ptr, rgn, true);
}
function findDescendantByClass(ptr, className, depth = 0) {
  if (!ptr || depth > 4) return null;
  const a = load();
  let child = a.GetWindow(ptr, GW_CHILD);
  while (child) {
    if (getClass(child) === className) return child;
    const deeper = findDescendantByClass(child, className, depth + 1);
    if (deeper) return deeper;
    child = a.GetWindow(child, GW_HWNDNEXT);
  }
  return null;
}
function hasWordDocumentPane(ptr) {
  return Boolean(
    findDescendantByClass(ptr, "_WwF") || findDescendantByClass(ptr, "_WwB") || findDescendantByClass(ptr, "_WwG")
  );
}
var OFFICE_WINDOW_CLASS = { Word: "OpusApp", Excel: "XLMAIN" };
function findEmbeddedOfficeWindow(parentPtr, appName) {
  const a = load();
  const wanted = OFFICE_WINDOW_CLASS[appName];
  let child = a.GetWindow(parentPtr, GW_CHILD);
  while (child) {
    if (getClass(child) === wanted && (appName !== "Word" || hasWordDocumentPane(child))) return child;
    child = a.GetWindow(child, GW_HWNDNEXT);
  }
  return null;
}
function isRealOfficeWindow(ptr, appName) {
  if (!isWindow(ptr)) return false;
  if (getClass(ptr) !== OFFICE_WINDOW_CLASS[appName]) return false;
  return appName !== "Word" || hasWordDocumentPane(ptr);
}
function isStillEmbedded(ptr, parentHwnd) {
  const a = load();
  if (!ptr || !a.IsWindow(ptr)) return false;
  const anc = a.GetAncestor(ptr, GA_PARENT);
  if (!anc) return false;
  return toHwnd(anc) === parentHwnd;
}
function focusOfficeWindow(ptr, appName) {
  const a = load();
  const targetThread = a.GetWindowThreadProcessId(ptr, null);
  const ourThread = a.GetCurrentThreadId();
  a.AttachThreadInput(ourThread, targetThread, true);
  try {
    let target2 = ptr;
    if (appName === "Word") {
      const pane = findDescendantByClass(ptr, "_WwG");
      if (pane) target2 = pane;
    }
    a.SetFocus(target2);
  } finally {
    a.AttachThreadInput(ourThread, targetThread, false);
  }
}
function windowBelongsToProcess(hwnd, pid) {
  if (!hwnd || !pid) return false;
  const a = load();
  const out = new Uint32Array(1);
  a.GetWindowPidOut(toPtr(hwnd), out);
  return out[0] === pid;
}
function rootWindowOf(hwnd) {
  if (!hwnd) return 0n;
  const a = load();
  const root = a.GetAncestor(toPtr(hwnd), GA_ROOT);
  return root ? toHwnd(root) : 0n;
}
function foregroundWindow() {
  const a = load();
  const h = a.GetForegroundWindow();
  return h ? toHwnd(h) : 0n;
}
function currentThreadFocusedHwnd() {
  const a = load();
  const info = { cbSize: a.guiThreadInfoSize };
  if (!a.GetGUIThreadInfo(a.GetCurrentThreadId(), info)) return 0n;
  return info.hwndFocus ? toHwnd(info.hwndFocus) : 0n;
}
function listTopLevelWindows() {
  const a = load();
  const k = koffi;
  const out = [];
  const cb = k.register((hwnd) => {
    try {
      if (a.IsWindowVisible(hwnd)) {
        const pidBuf = [0];
        const pid = a.GetWindowThreadProcessId(hwnd, pidBuf);
        const rect = { left: 0, top: 0, right: 0, bottom: 0 };
        a.GetWindowRect(hwnd, rect);
        out.push({
          hwnd: toHwnd(hwnd),
          pid,
          cls: readText(a.GetClassNameA, hwnd),
          title: readText(a.GetWindowTextA, hwnd),
          rect
        });
      }
    } catch {
    }
    return true;
  }, k.pointer("TwEnumWindowsProc"));
  try {
    a.EnumWindows(cb, 0);
  } finally {
    k.unregister(cb);
  }
  return out;
}
function officeThreadFocusedHwnd(ptr) {
  const a = load();
  if (!ptr || !a.IsWindow(ptr)) return 0n;
  const tid = a.GetWindowThreadProcessId(ptr, null);
  if (!tid) return 0n;
  const info = { cbSize: a.guiThreadInfoSize };
  if (!a.GetGUIThreadInfo(tid, info)) return 0n;
  return info.hwndFocus ? toHwnd(info.hwndFocus) : 0n;
}
function clientOrigin(ptr) {
  const origin = { x: 0, y: 0 };
  return load().ClientToScreen(ptr, origin) ? origin : null;
}
function raiseAbove(ptr, afterPtr) {
  return load().SetWindowPos(ptr, afterPtr, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE);
}
var GWLP_HWNDPARENT = -8;
function setOwner(ptr, ownerPtr) {
  load().SetWindowLongPtrA(ptr, GWLP_HWNDPARENT, toHwnd(ownerPtr));
}
var DWMWA_NCRENDERING_POLICY = 2;
var DWMNCRP_DISABLED = 1;
var DWMWA_WINDOW_CORNER_PREFERENCE = 33;
var DWMWCP_DONOTROUND = 1;
function removeWindowDecoration(ptr) {
  const a = load();
  const set = (attr, value) => {
    const buf = Buffer.alloc(4);
    buf.writeInt32LE(value, 0);
    try {
      return a.DwmSetWindowAttribute(ptr, attr, buf, 4);
    } catch {
      return -1;
    }
  };
  const shadow = set(DWMWA_NCRENDERING_POLICY, DWMNCRP_DISABLED);
  const corners = set(DWMWA_WINDOW_CORNER_PREFERENCE, DWMWCP_DONOTROUND);
  return `shadow=${shadow === 0 ? "off" : `hr:${shadow}`} corners=${corners === 0 ? "square" : `hr:${corners}`}`;
}


export { SW_HIDE, SW_SHOW, clientOrigin, clientSize, clipToContent, currentThreadFocusedHwnd, findEmbeddedOfficeWindow, focusOfficeWindow, foregroundWindow, frameInsets, getClass, getTitle, isRealOfficeWindow, isStillEmbedded, isWindow, isWindowVisible, koffi, listTopLevelWindows, load, officeThreadFocusedHwnd, raiseAbove, removeWindowDecoration, rootWindowOf, setOwner, setParent, setWindowPos, showWindow, toHwnd, toPtr, windowBelongsToProcess, windowRect };
