// Shared by index.html and admin.html
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDPT1RO7G4X_MCBu5yUnxd5pzA5JzbNmnU",
  authDomain: "nexora-d43be.firebaseapp.com",
  projectId: "nexora-d43be",
  storageBucket: "nexora-d43be.firebasestorage.app",
  messagingSenderId: "798522694457",
  appId: "1:798522694457:web:27caf64f0c371e02fe26e8",
  measurementId: "G-CXPK4FJ7RB"
};

export const ADMIN_EMAIL = "dhannjayuphade5@gmail.com";
// These three numbers must match firestore.rules
export const INSTALL_POINTS = 20;
export const INVITE_POINTS = 50;
export const UPDATE_POINTS = 10;
export const CATEGORIES = ["Education", "Games", "Tools", "Productivity", "Social", "Entertainment", "Other"];

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const $ = id => document.getElementById(id);
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
/** Returns a normalised http(s) URL, or "" if the value is not one. */
export const webUrl = v => {
  try { const u = new URL(String(v || "").trim()); return ["http:", "https:"].includes(u.protocol) ? u.href : ""; }
  catch { return ""; }
};
/** A link that opens an installed app (its deep link). Script-like schemes are refused. */
export const appLink = v => {
  const s = String(v || "").trim();
  return /^[a-z][a-z0-9+.-]*:\/\/\S+$/i.test(s) && !/^(javascript|data|vbscript|file|blob):/i.test(s) ? s : "";
};
/** Image source safe to place inside an HTML attribute. */
export const imgSrc = v => /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v || "") ? v : esc(webUrl(v));
/** Icon with a coloured letter behind it, shown if the image is missing. */
export const icon = (src, name, cls = "icon") => {
  const s = imgSrc(src);
  return `<span class="${cls} ph">${esc((String(name || "?").trim()[0] || "?").toUpperCase())}${s ? `<img src="${s}" alt="" referrerpolicy="no-referrer">` : ""}</span>`;
};
document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.remove(); }, true);

export const when = t => t?.toDate ? t.toDate().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—";
export const millis = t => t?.toMillis ? t.toMillis() : 0;
export const stars = n => `<span class="stars" aria-label="${n} of 5 stars">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= Math.round(n) ? "on" : ""}">★</i>`).join("")}</span>`;

let toastTimer;
export const toast = message => {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3800);
};

/** One click handler for every element with data-act. Values stay in data-* and are never run as code. */
export const actions = map => document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act]");
  if (!el || el.disabled || !map[el.dataset.act]) return;
  e.preventDefault();
  try { await map[el.dataset.act](el.dataset, el); }
  catch (err) { console.error(err); toast(friendly(err)); }
});

export const friendly = e => ({
  "permission-denied": "Permission denied. Publish the new Firestore rules.",
  "auth/popup-blocked": "Popup blocked. Allow popups and try again.",
  "auth/popup-closed-by-user": "Sign-in cancelled.",
  "auth/unauthorized-domain": "Add this website domain in Firebase → Authorized domains.",
  "auth/operation-not-allowed": "Enable this sign-in method in Firebase Authentication.",
  "auth/email-already-in-use": "This email already has an account. Please sign in.",
  "auth/invalid-credential": "Wrong email or password.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/invalid-email": "Enter a valid email address."
}[e?.code] || e?.message || "Something went wrong.");
