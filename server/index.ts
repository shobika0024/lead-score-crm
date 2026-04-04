import express, { Request, Response } from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Instagram Auth Callback
app.get('/auth/instagram/callback', async (req: Request, res: Response) => {
  const { code } = req.query;

  if (!code) {
    return res.status(400).send('No code provided');
  }

  try {
    // Step 1: Exchange code for short-lived access token
    const formData = new FormData();
    formData.append('client_id', process.env.VITE_INSTAGRAM_APP_ID || '');
    formData.append('client_secret', process.env.VITE_INSTAGRAM_APP_SECRET || '');
    formData.append('grant_type', 'authorization_code');
    formData.append('redirect_uri', process.env.VITE_INSTAGRAM_REDIRECT_URI || '');
    formData.append('code', code as string);

    const response = await axios.post('https://api.instagram.com/oauth/access_token', formData);
    const { access_token, user_id } = response.data;

    console.log('Short-lived token:', access_token);

    // Step 2: Exchange for long-lived token (optional but recommended for CRM)
    const longLivedResponse = await axios.get('https://graph.instagram.com/access_token', {
      params: {
        grant_type: 'ig_exchange_token',
        client_secret: process.env.VITE_INSTAGRAM_APP_SECRET,
        access_token: access_token
      }
    });

    const longLivedToken = longLivedResponse.data.access_token;
    console.log('Long-lived token:', longLivedToken);

    // Redirect user back to local app with connection status
    res.redirect(`http://localhost:3000/settings?tab=connectors&status=connected&user_id=${user_id}`);
  } catch (error: any) {
    console.error('Instagram Auth Error:', error.response?.data || error.message);
    res.status(500).send('Authentication failed');
  }
});

app.listen(PORT, () => {
  console.log(`Auth Server running at http://localhost:${PORT}`);
});
