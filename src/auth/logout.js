import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export const logout = async () => {
  await signOut(auth);
  localStorage.removeItem("auth"); 
  window.dispatchEvent(new Event("auth-change"));
};
