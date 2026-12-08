# FE: the React frontend (Atlas Room)

React 19 (JavaScript) with Vite, React Router, Context API, Axios and Tailwind CSS. This is the CE1 project converted to React. It works with the backend in `../CE2`.

```bash
npm install
npm run dev      # http://localhost:5173 (start the backend in ../CE2 too)
npm run build    # creates dist, the backend serves it
```
In development the app calls `http://localhost:3000/api`. After the build it calls `/api` on the same address. To use another server, put `VITE_API_URL=https://your-server/api` in a `.env` file (see `.env.example`).

Folders in `src`: `api` (Axios), `Context` (login and notifications), `Components`, `Pages`, `constants`, `utils`.
