import { useState, useEffect } from 'react'
import './App.css'

import { Routes, Route, useLocation } from 'react-router-dom';
import Register from './component/pages/Register';
// import Login from './component/pages/Login';
import Dashboard from './component/pages/Dashboard';
import Home from './component/pages/Home';



function App() {
  // const [count, setCount] = useState(0)
    // const location = useLocation();

    

  const [intro, setIntro] = useState(false);

  useEffect(() => {
    let timeoutId = null;
    const playIntro = () => {
      const played = sessionStorage.getItem("bgIntroPlayed");
      if (played) return;
      setIntro(true);
      // ensure the animation completes then mark as played
      timeoutId = setTimeout(() => {
        setIntro(false);
        try { sessionStorage.setItem("bgIntroPlayed", "1"); } catch (e) {}
      }, 900);
    };

    // Play on first load if not played
    playIntro();

    // Also play when user scrolls / interacts (for slower loads or if they navigate back)
    const onScroll = () => playIntro();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true });
    window.addEventListener("touchstart", onScroll, { passive: true });

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchstart", onScroll);
    };
  }, []);

  return (
    <div className="app-root">
      <div className={`bg-left ${intro ? "shift-right" : ""}`}></div>
      <div className={`bg-right ${intro ? "shift-left" : ""}`}></div>
      <div className="photo photo-left1" aria-hidden="true"></div>
      <div className="photo photo-left2" aria-hidden="true"></div>
      <div className="photo photo-right2" aria-hidden="true"></div>

      <main className="app-content">
        <AppRoutes />
      </main>
    </div>
  );
}

function AppRoutes(){
  const location = useLocation();
  const background = location.state && location.state.background;

  return (
    <>
      <Routes location={background || location}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      {/* Show modal when a background location is set (navigated from a page) */}
      {background && location.pathname === "/register" && <Register />}
    </>
  );
}

export default App
