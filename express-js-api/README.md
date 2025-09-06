mkdir express-js-api && cd express-js-api
npm init -y
npm i express cors morgan dotenv
npm i -D nodemon

express-js-api
├─ .env
├─ package.json
├─ src
│  ├─ server.js
│  ├─ app.js
│  ├─ routes
│  │  ├─ index.js
│  │  └─ todos.routes.js
│  ├─ controllers
│  │  └─ todos.controller.js
│  └─ middleware
│     ├─ errorHandler.js
│     └─ notFound.js


npm run dev
# NEW terminal:
curl http://localhost:3000/health
curl http://localhost:3000/api/v1/todos
curl -X POST http://localhost:3000/api/v1/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Build JS API"}'
