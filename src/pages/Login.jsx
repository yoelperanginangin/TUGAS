import React from 'react';

export default function Login(){
  return (
    <div className="container">
      <h1 className="page-title">Login</h1>

      <form className="form" onSubmit={(e)=>{ e.preventDefault(); alert('Dummy login berhasil (tidak nyata)'); }}>
        <label>Username</label>
        <input required name="username" />

        <label>Password</label>
        <input type="password" required name="password" />

        <div style={{marginTop:12}}>
          <button type="submit" style={{padding:'8px 12px', borderRadius:6, border:'none', background:'#4f46e5', color:'#fff', cursor:'pointer'}}>Masuk</button>
        </div>
      </form>
    </div>
  );
}
