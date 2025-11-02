import React, {useState} from 'react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

export default function Profile(){
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [mode, setMode] = useState('login');

  async function submit(e){
    e.preventDefault();
    try{
      if(mode==='signup'){
        await createUserWithEmailAndPassword(auth, email, pw);
        alert('Account created successfully!');
      }else{
        await signInWithEmailAndPassword(auth, email, pw);
        alert('Logged in successfully!');
      }
    }catch(err){
      console.error('Auth error:', err);
      if(err.code === 'auth/invalid-login-credentials'){
        alert('Invalid email or password. Please check your credentials.');
      }else if(err.code === 'auth/email-already-in-use'){
        alert('An account with this email already exists.');
      }else if(err.code === 'auth/weak-password'){
        alert('Password should be at least 6 characters.');
      }else if(err.code === 'auth/invalid-email'){
        alert('Please enter a valid email address.');
      }else{
        alert('Authentication error: ' + err.message);
      }
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-form">
        <h3>{mode==='signup' ? 'Sign Up' : 'Login'}</h3>
        <form onSubmit={submit}>
          <input className="form-control" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input type="password" className="form-control" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)} required />
          <button className="btn btn-primary">{mode==='signup' ? 'Sign Up' : 'Login'}</button>
        </form>
        <button className="btn btn-link mt-2" onClick={()=>setMode(mode==='signup'?'login':'signup')}>Switch to {mode==='signup'?'Login':'Sign Up'}</button>
      </div>
    </div>
  );
}
