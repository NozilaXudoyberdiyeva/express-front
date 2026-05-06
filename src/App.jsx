import React, { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Register from './pages/Register'
import Home from './pages/Home'
import Login from './pages/Login'
import Sidebar from './components/Sidebar'
import { jwtDecode } from 'jwt-decode'
import Layout from './pages/Layout'

const App = () => {
  let [token, setToken] = useState(null)
  let [decode, setDecode] = useState({})
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
     const storedToken = localStorage.getItem("token");
  if (storedToken) {
    try {
      const decoded = jwtDecode(storedToken)
      setToken(storedToken)
      setDecode(decoded);
    } catch (err) {
      console.log(err.message);
    }
  }


    setLoading(false);
  }, [])

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <Routes>
        {!token ? (
          <>
            <Route index element={<Login />} />
            <Route path="*" element={<Navigate to="/layout" />} />
          </>
        ) : decode.role == "ADMIN" ? (
          <>
            <Route path="/layout" element={<Layout />}>
              <Route path="guruhlar" element={<h1>Guruhlar</h1>} />
              <Route path="vazifalar" element={<h1>Vazifalar</h1>} />
              <Route path="ish_haqi" element={<h1>Ish haqi</h1>} />
              <Route
                path="uyga_vazifalar"
                element={<h1>Uyga vazifalar</h1>}
              />
              <Route
                path="mentor_a"
                element={<h1>Mentor Analytics</h1>}
              />
              <Route path="jarimalar" element={<h1>Jarimalar</h1>} />
              <Route
                path="sinov_darsi"
                element={<h1>Sinov darsi</h1>}
              />
            </Route>
          </>
        ) : (
          <>
            <Route path="/layout" element={<Layout />}>
              <Route path="/layout/uyga_v" element={<h1>Uyga vazifalar</h1>} />
              <Route
                path="/layout/natijalarim"
                element={<h1>Natijalarim</h1>}
              />
              <Route path="/layout/coins" element={<h1>Coin tarixi</h1>} />
            </Route>
          </>
        )}
      </Routes>
    </div>
  );
}

export default App
