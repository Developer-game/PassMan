import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import {auth} from "../firebase";

const provider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  // localStorage.getItem("passdata1");
  // localStorage.setItem("passdata1", JSON.stringify({
  //   uid: user.uid,
  //   name: user.displayName,
  //   email: user.email,
  //   photo: user.photoURL,
  // }));
  localStorage.setItem("auth", "true");

  return user;
};
