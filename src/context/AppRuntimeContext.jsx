import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi, itemApi, tokenStorage } from '../services/api';

const AppContext = createContext(null);

const EMPTY_CITY = {
  name: '',
  state: '',
  country: '',
  population: '',
  area: '',
  density: '',
  mayor: '',
  commissioner: '',
  established: '',
  pincode: '',
  stdCode: '',
  overview: '',
  waterCoverage: 0,
  roadNetwork: 0,
  hospitals: 0,
  schools: 0,
  parks: 0,
  busRoutes: 0,
  policeStations: 0,
  fireStations: 0,
  wasteManagement: 0,
};

function normalizeItem(item) {
  if (!item) return item;
  return { ...item, id: item._id || item.id };
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [issues, setIssues] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [cityData, setCityData] = useState(EMPTY_CITY);
  const [services, setServices] = useState([]);
  const [landingServices, setLandingServices] = useState([]);
  const [landingStats, setLandingStats] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [infrastructure, setInfrastructure] = useState([]);
  const [analytics, setAnalytics] = useState({
    weekly: [],
    categories: [],
    monthly: [],
    uptime: [],
    radar: [],
  });
  const [authLoading, setAuthLoading] = useState(true);
  const [appLoading, setAppLoading] = useState(false);
  const [appError, setAppError] = useState('');

  const bootstrapApp = async () => {
    setAppLoading(true);
    setAppError('');
    try {
      const [{ data: profileData }, { data: dashboardData }] = await Promise.all([
        tokenStorage.get() ? authApi.profile() : Promise.resolve({ data: { user: null } }),
        itemApi.getDashboardBundle(),
      ]);

      setUser(profileData.user);
      setCityData(dashboardData.city || EMPTY_CITY);
      setIssues((dashboardData.issues || []).map(normalizeItem));
      setFeedback((dashboardData.feedback || []).map(normalizeItem));
      setServices((dashboardData.services || []).map(normalizeItem));
      setLandingServices((dashboardData.landingServices || []).map(normalizeItem));
      setLandingStats((dashboardData.landingStats || []).map(normalizeItem));
      setAlerts((dashboardData.alerts || []).map(normalizeItem));
      setEmergencyContacts((dashboardData.emergency || []).map(normalizeItem));
      setInfrastructure((dashboardData.infrastructure || []).map(normalizeItem));
      setAnalytics({
        weekly: (dashboardData.analytics?.weekly || []).map(normalizeItem),
        categories: (dashboardData.analytics?.categories || []).map(normalizeItem),
        monthly: (dashboardData.analytics?.monthly || []).map(normalizeItem),
        uptime: (dashboardData.analytics?.uptime || []).map(normalizeItem),
        radar: (dashboardData.analytics?.radar || []).map(normalizeItem),
      });
    } catch (error) {
      if (tokenStorage.get()) {
        tokenStorage.clear();
        setUser(null);
      }
      setAppError(error.response?.data?.message || 'Unable to load application data.');
    } finally {
      setAppLoading(false);
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    bootstrapApp();
  }, []);

  const login = async (email, password, fullName) => {
    const { data } = await authApi.login({ email, password, fullName });
    tokenStorage.set(data.token);
    setUser(data.user);
    await bootstrapApp();
    return data.user.role;
  };

  const logout = () => {
    tokenStorage.clear();
    setUser(null);
  };

  const addIssue = async (issue) => {
    const { data } = await itemApi.create({ ...issue, type: 'issue' });
    const nextIssue = normalizeItem(data);
    setIssues((prev) => [nextIssue, ...prev]);
    return nextIssue;
  };

  const updateIssue = async (id, updates) => {
    const { data } = await itemApi.update(id, updates);
    const nextIssue = normalizeItem(data);
    setIssues((prev) => prev.map((item) => (item.id === id ? nextIssue : item)));
    return nextIssue;
  };

  const deleteIssue = async (id) => {
    await itemApi.remove(id);
    setIssues((prev) => prev.filter((item) => item.id !== id));
  };

  const addFeedback = async (fb) => {
    const { data } = await itemApi.create({ ...fb, type: 'feedback' });
    const nextFeedback = normalizeItem(data);
    setFeedback((prev) => [nextFeedback, ...prev]);
    return nextFeedback;
  };

  const updateService = async (id, updates) => {
    const { data } = await itemApi.update(id, updates);
    const nextService = normalizeItem(data);
    setServices((prev) => prev.map((item) => (item.id === id ? nextService : item)));
    return nextService;
  };

  const updateCityData = async (updates) => {
    const { data } = await itemApi.updateCity(updates);
    setCityData(data || EMPTY_CITY);
    return data;
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        issues,
        addIssue,
        updateIssue,
        deleteIssue,
        feedback,
        addFeedback,
        cityData,
        updateCityData,
        services,
        updateService,
        landingServices,
        landingStats,
        alerts,
        emergencyContacts,
        infrastructure,
        analytics,
        authLoading,
        appLoading,
        appError,
        reloadAppData: bootstrapApp,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
