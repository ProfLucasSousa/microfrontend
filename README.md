# 🧩 Microfrontends com React + Vite + Module Federation

Este guia mostra como criar uma aplicação com **microfrontends usando React e Vite**, utilizando o plugin de **Module Federation** para compartilhar componentes entre aplicações.

---

## 📦 Estrutura do projeto

```bash
microfrontends-vite/
│
├── app-shell/       # App container (host)
└── app-login/       # Microfrontend (remote)
```

---

## 🛠️ Passo a passo

### 1️⃣ Criar os projetos com Vite

```bash
npm create vite@latest app-shell
npm create vite@latest app-login
```

---

### 2️⃣ Instalar o plugin `vite-plugin-module-federation`

Instale em **ambos os projetos**:

```bash
npm install @originjs/vite-plugin-federation --save-dev
```

---

### 3️⃣ Configurar o **Remote App** (`app-login`)

#### 📁 `app-login/vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'loginApp',
      filename: 'remoteEntry.js',
      exposes: {
        './Login': './src/components/Login.jsx',
      },
      shared: ['react', 'react-dom']
    })
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    port: 3001,
  }
})
```

#### 📁 `app-login/src/components/Login.jsx`

```jsx
import React from 'react'

const Login = () => {
  return <div>Login Microfrontend Vite</div>
}

export default Login
```

---

### 4️⃣ Configurar o **Host App** (`app-shell`)

#### 📁 `app-shell/vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-module-federation"

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'appShell',
      remotes: {
        loginApp: 'http://localhost:4173/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom']
    })
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    port: 3000,
  }
})
```

#### 📁 `app-shell/src/App.jsx`

```jsx
import React, { Suspense } from 'react'

const Login = React.lazy(() => import('loginApp/Login'))

function App() {
  return (
    <div>
      <h1>App Shell (Host)</h1>
      <Suspense fallback={<div>Carregando login...</div>}>
        <Login />
      </Suspense>
    </div>
  )
}

export default App
```

---

## ▶️ 5. Rodar os dois projetos

**Terminal 1:**

```bash
cd app-login
npm run build
npm run preview
```

**Terminal 2:**

```bash
cd app-shell
npm run dev
```

Acesse: `http://localhost:3000`  
Você verá a aplicação `App Shell` renderizando o componente do microfrontend `app-login`.

---

## ✅ Pronto!

Você agora tem um microfrontend funcional com:

- 🧠 **React + Vite**
- ⚙️ **Module Federation**
- 🚀 Independência entre apps

---

## 🔁 Próximos passos sugeridos

- HMR entre os apps (Hot Module Replacement)
- Deploy separado para cada app
- Versionamento e cache busting de remotes
- Comunicação entre apps (eventos customizados, stores globais)
- Carregamento remoto baseado em rota

---

## 📚 Referências

- [vite-plugin-module-federation (OriginJS)](https://github.com/originjs/vite-plugin-federation)
- [Microfrontends — Martin Fowler](https://martinfowler.com/articles/micro-frontends.html)
