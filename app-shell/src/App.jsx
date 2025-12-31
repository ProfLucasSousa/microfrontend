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