import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

const PORT = 5001;

// Mock Meta Authorization Screen
app.get('/oauth/authorize', (req, res) => {
  const { client_id, redirect_uri, scope, state } = req.query;

  res.send(`
    <style>
      body { font-family: -apple-system, sans-serif; background: #fafafa; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
      .card { background: white; border: 1px solid #dbdbdb; padding: 40px; border-radius: 8px; max-width: 400px; text-align: center; }
      .logo { font-size: 24px; font-weight: bold; color: #1c1e21; margin-bottom: 20px; }
      .icon { width: 60px; height: 60px; background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); border-radius: 12px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; }
      .icon svg { fill: white; width: 35px; height: 35px; }
      h2 { font-size: 18px; margin-bottom: 10px; color: #262626; }
      p { color: #8e8e8e; font-size: 14px; margin-bottom: 30px; line-height: 1.5; }
      .btn { background: #0095f6; color: white; border: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; cursor: pointer; text-decoration: none; display: inline-block; width: 100%; box-sizing: border-box; }
      .cancel { color: #0095f6; font-size: 14px; margin-top: 20px; cursor: pointer; display: block; text-decoration: none; }
    </style>
    <div class="card">
      <div class="logo">Meta Developers</div>
      <div class="icon">
        <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.166.054 1.791.247 2.212.417.559.213.947.462 1.364.88.416.417.667.815.881 1.37.17.421.363 1.046.417 2.212.058 1.266.069 1.645.069 4.849s-.011 3.584-.069 4.849c-.054 1.166-.247 1.791-.417 2.212-.213.56-.462.948-.88 1.364-.417.416-.815.668-1.37.881-.421.17-1.046.363-2.212.417-1.266.058-1.645.07-4.849.07s-3.584-.011-4.849-.07c-1.166-.054-1.791-.247-2.212-.417-.56-.213-.948-.462-1.364-.88-.417-.417-.668-.815-.881-1.37-.17-.421-.363-1.046-.417-2.212-.058-1.266-.069-1.645-.069-4.849s.011-3.584.069-4.849c.054-1.166.247-1.791.417-2.212.213-.56.462-.948.88-1.364.417-.416.815-.668 1.37-.881.421-.17 1.046-.363 2.212-.417 1.266-.058 1.645-.07 4.849-.07zM12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.741 0 12s.014 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126s1.337 1.079 2.126 1.384c.766.296 1.636.499 2.913.558C8.333 23.988 8.741 24 12 24s3.667-.014 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384s1.079-1.338 1.384-2.126c.296-.765.499-1.636.558-2.913.058-1.28.072-1.687.072-4.947s-.014-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126s-1.338-1.079-2.126-1.384c-.765-.296-1.636-.499-2.913-.558C15.667.012 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
      </div>
      <h2>Instagram Account Setup</h2>
      <p><b>Lead Score CRM</b> is requesting access to your Instagram profile data (User ID, Reels, Posts).</p>
      <a href="${redirect_uri}?code=local_mock_code_${Math.random().toString(36).substring(7)}" class="btn">Allow Access</a>
      <a href="/" class="cancel">Cancel</a>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(`Mock Meta Portal running at http://localhost:${PORT}`);
});
