import { BrowserRouter, Navigate, Route, Routes, Outlet } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { useUserStore } from './store/useUserStore';
import EditUser from './pages/EditUser/EditUser';
import Home from './pages/Home/Home';
import './App.css';

const Layout = () => {
  const user = useUserStore((state) => state.users[0]);

  return (
    <div className="app-layout">
      <Header 
        userName={user?.username || 'Ivan1234'} 
        userAvatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan" 
      />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          
          <Route path="edit/:id" element={<EditUser />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;