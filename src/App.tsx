/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Feedback from './pages/Feedback';
import Requests from './pages/Requests';
import Admin from './pages/Admin';

export default function App() {
  const loaction = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Telegram Web App SDK
    const closeRoutes = ["/"
    ];
    if (window.Telegram?.WebApp) {
      const webApp = window.Telegram.WebApp;
      webApp.expand();
      webApp.ready();
      webApp.disableVerticalSwipes();
      if (closeRoutes.includes(location.pathname)) {
        webApp.BackButton.hide();
      } else {
        webApp.BackButton.show();

        const handleBackClick = () => {
          if (closeRoutes.includes(location.pathname)) {
            webApp.close();
          } else {
            navigate(-1);
          }
        };

        webApp.BackButton.onClick(handleBackClick);
        return () => {
          webApp.BackButton.offClick(handleBackClick);
        };
      }
    }
  }, [location, navigate]);

  return (
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="requests" element={<Requests />} />
            <Route path="admin" element={<Admin />} />
          </Route>
        </Routes>
  );
}
