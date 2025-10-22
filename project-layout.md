rbac-mongo-express/
├─ package.json
├─ src/
│  ├─ server.js
│  ├─ app.js
│  ├─ config/
│  │  └─ db.js
│  ├─ models/
│  │  ├─ Permission.js
│  │  ├─ Role.js
│  │  ├─ User.js
│  │  ├─ MenuItem.js
│  │  └─ index.js
│  ├─ middlewares/
│  │  ├─ attachUser.js
│  │  └─ requirePermission.js
│  ├─ services/
│  │  ├─ PermissionService.js
│  │  └─ MenuTreeService.js
│  ├─ controllers/
│  │  ├─ AdminController.js
│  │  └─ DemoController.js
│  └─ routes/
│     ├─ admin.js
│     ├─ me.js
│     └─ demoRoutes.js
└─ scripts/
   └─ seed.js
