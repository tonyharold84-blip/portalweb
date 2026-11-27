import { createContext, useContext, useState, useCallback } from "react";
import {
  initialSpecialties,
  initialActivities,
  initialEnrollments,
} from "../data/initialData";

const CMSContext = createContext();

export function CMSProvider({ children }) {
  const [specialties, setSpecialties] = useState(() => {
    const saved = localStorage.getItem("cetpro_specialties");
    return saved ? JSON.parse(saved) : initialSpecialties;
  });

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem("cetpro_activities");
    return saved ? JSON.parse(saved) : initialActivities;
  });

  const [enrollments, setEnrollments] = useState(() => {
    const saved = localStorage.getItem("cetpro_enrollments");
    return saved ? JSON.parse(saved) : initialEnrollments;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem("cetpro_admin") === "true";
  });

  // Persist helpers
  const persist = (key, data) => localStorage.setItem(key, JSON.stringify(data));

  // Admin login
  const login = useCallback((password) => {
    if (password === "cetpro2027") {
      setIsAdmin(true);
      localStorage.setItem("cetpro_admin", "true");
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAdmin(false);
    localStorage.removeItem("cetpro_admin");
  }, []);

  // Specialties CRUD
  const addSpecialty = useCallback((specialty) => {
    setSpecialties((prev) => {
      const newId = prev.length > 0 ? Math.max(...prev.map((s) => s.id)) + 1 : 1;
      const updated = [...prev, { ...specialty, id: newId }];
      persist("cetpro_specialties", updated);
      return updated;
    });
  }, []);

  const updateSpecialty = useCallback((id, data) => {
    setSpecialties((prev) => {
      const updated = prev.map((s) => (s.id === id ? { ...s, ...data } : s));
      persist("cetpro_specialties", updated);
      return updated;
    });
  }, []);

  const deleteSpecialty = useCallback((id) => {
    setSpecialties((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      persist("cetpro_specialties", updated);
      return updated;
    });
  }, []);

  const togglePublishSpecialty = useCallback((id) => {
    setSpecialties((prev) => {
      const updated = prev.map((s) =>
        s.id === id ? { ...s, published: !s.published } : s
      );
      persist("cetpro_specialties", updated);
      return updated;
    });
  }, []);

  // Activities CRUD
  const addActivity = useCallback((activity) => {
    setActivities((prev) => {
      const newId = prev.length > 0 ? Math.max(...prev.map((a) => a.id)) + 1 : 1;
      const updated = [...prev, { ...activity, id: newId }];
      persist("cetpro_activities", updated);
      return updated;
    });
  }, []);

  const updateActivity = useCallback((id, data) => {
    setActivities((prev) => {
      const updated = prev.map((a) => (a.id === id ? { ...a, ...data } : a));
      persist("cetpro_activities", updated);
      return updated;
    });
  }, []);

  const deleteActivity = useCallback((id) => {
    setActivities((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      persist("cetpro_activities", updated);
      return updated;
    });
  }, []);

  const togglePublishActivity = useCallback((id) => {
    setActivities((prev) => {
      const updated = prev.map((a) =>
        a.id === id ? { ...a, published: !a.published } : a
      );
      persist("cetpro_activities", updated);
      return updated;
    });
  }, []);

  // Enrollments
  const addEnrollment = useCallback((enrollment) => {
    setEnrollments((prev) => {
      const newId = prev.length > 0 ? Math.max(...prev.map((e) => e.id)) + 1 : 1;
      const updated = [
        ...prev,
        { ...enrollment, id: newId, date: new Date().toISOString().split("T")[0], status: "pendiente" },
      ];
      persist("cetpro_enrollments", updated);
      return updated;
    });
  }, []);

  const updateEnrollmentStatus = useCallback((id, status) => {
    setEnrollments((prev) => {
      const updated = prev.map((e) => (e.id === id ? { ...e, status } : e));
      persist("cetpro_enrollments", updated);
      return updated;
    });
  }, []);

  const deleteEnrollment = useCallback((id) => {
    setEnrollments((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      persist("cetpro_enrollments", updated);
      return updated;
    });
  }, []);

  const value = {
    specialties,
    activities,
    enrollments,
    isAdmin,
    login,
    logout,
    addSpecialty,
    updateSpecialty,
    deleteSpecialty,
    togglePublishSpecialty,
    addActivity,
    updateActivity,
    deleteActivity,
    togglePublishActivity,
    addEnrollment,
    updateEnrollmentStatus,
    deleteEnrollment,
  };

  return <CMSContext.Provider value={value}>{children}</CMSContext.Provider>;
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return context;
}

