# Deploying Tic-Tac-Toe to the Web

Since your app uses a Node.js backend and MongoDB, it needs a hosting provider that supports dynamic servers (not just static files). **Render.com** is a great free option.

## 1. Prepare for Deployment
- [x] **Verified**: Code is ready.
- [x] **Configured**: `package.json` has a `start` script.
- [x] **Updated**: Server listens on the correct port and frontend uses relative paths.

## 2. Push to GitHub
1. Create a repository on GitHub.
2. Push your project code to the repository.

## 3. Deploy to Render
1. Sign up/Login to [Render.com](https://render.com).
2. Click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Settings:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Click **Create Web Service**.

## 4. Environment Variables (Optional)
The MongoDB URI is currently in `server.js`. For better security, you can set it as an Environment Variable in Render:
- Key: `MONGODB_URI`
- Value: `mongodb+srv://...`
- Update `server.js` to use `process.env.MONGODB_URI`.

Once deployed, Render will give you a public URL (e.g., `https://tic-tac-toe.onrender.com`) to share with friends!
