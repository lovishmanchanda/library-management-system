# CE2: the backend (Atlas Room API)

Express 4, Mongoose 8 and MongoDB Atlas, with bcrypt and JWT. The code follows the MVC structure: `models`, `controllers` and `Routes` (the React app in `../FE` is the view).

```bash
npm install
```
Copy `.env.example` to `.env` and fill in `MONGODB_URI` and `JWT_SECRET`, then:
```bash
npm run dev      # nodemon
npm start        # plain node
```
The API runs on http://localhost:3000/api. After `npm run build` in `../FE`, the same server also serves the React app.

- All endpoints: [`docs/api-reference.md`](docs/api-reference.md)
- Demo data scripts: `scripts/` (see the main [README](../README.md))
