// Arquivo mantido apenas como placeholder para futuras implementações manuais
import { initializeApp, getApps, getApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "manual-setup-required",
  authDomain: "manual-setup-required",
  projectId: "manual-setup-required",
  storageBucket: "manual-setup-required",
  messagingSenderId: "manual-setup-required",
  appId: "manual-setup-required"
};

// Inicialização segura que não trava o app
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = {};
export const db = {};
