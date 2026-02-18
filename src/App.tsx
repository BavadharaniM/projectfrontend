import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProductManagement from './components/ProductManagement';
import OrderHistory from './components/OrderHistory';
import Analytics from './components/Analytics';
import Inventory from './components/Inventory';
import Settings from './components/Settings';
import { FiBell } from 'react-icons/fi';

const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<string>('dashboard');
  const [userName] = useState<string>('Guest User');

  const renderContent = () => {
    switch (activeItem) {
      case 'dashboard':
        return <Dashboard setActiveItem={setActiveItem} />;
      case 'products':
        return <ProductManagement />;
      case 'orders':
        return <OrderHistory />;
      case 'analytics':
        return <Analytics />;
      case 'inventory':
        return <Inventory />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard setActiveItem={setActiveItem} />;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: '#f5f7fa',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen'",
      }}
    >
      {/* Sidebar */}
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Navbar */}
        <div
          style={{
            background:
              'linear-gradient(to right, #f8f9fb 0%, #f0f3f7 100%)',
            padding: '1.5rem 2.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          }}
        >
          <div
            style={{
              fontSize: '1.8rem',
              fontWeight: 700,
              color: '#1a2332',
            }}
          >
            Welcome, {userName}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
            }}
          >
            <FiBell size={22} style={{ cursor: 'pointer', color: '#7f8c8d' }} />

            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: '#2E7D32',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 700,
                boxShadow: '0 2px 8px rgba(46,125,50,0.3)',
              }}
            >
              GU
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div
          style={{
            flex: 1,
            padding: '2.5rem',
            overflowY: 'auto',
            background:
              'linear-gradient(to bottom, #f8f9fb 0%, #f0f3f7 100%)',
          }}
        >
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default App;
