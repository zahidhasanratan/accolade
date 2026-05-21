"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import LoginModal from "@/components/LoginModal";
import {
  fetchCurrentMember,
  getStoredMember,
  loginMember,
  logoutMember,
  registerMember,
  updateMemberProfile,
} from "@/lib/auth";

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export default function AuthProvider({ children }) {
  const router = useRouter();
  const [member, setMember] = useState(null);
  const [ready, setReady] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState("login");
  const [bookingRedirect, setBookingRedirect] = useState(null);

  useEffect(() => {
    const stored = getStoredMember();
    if (stored) {
      setMember(stored);
    }

    fetchCurrentMember()
      .then((current) => setMember(current))
      .finally(() => setReady(true));
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setBookingRedirect(null);
  }, []);

  const openAuthModal = useCallback((view = "login", redirectPath = null) => {
    setAuthModalView(view);
    setBookingRedirect(redirectPath);
    setAuthModalOpen(true);
  }, []);

  const completeBookingRedirect = useCallback(() => {
    if (bookingRedirect) {
      router.push(bookingRedirect);
    }
    setBookingRedirect(null);
    setAuthModalOpen(false);
  }, [bookingRedirect, router]);

  const handleLogin = useCallback(
    async (payload) => {
      const result = await loginMember(payload);
      if (result.ok) {
        setMember(result.member);
        if (bookingRedirect) {
          completeBookingRedirect();
        } else {
          setAuthModalOpen(false);
        }
      }
      return result;
    },
    [bookingRedirect, completeBookingRedirect]
  );

  const handleRegister = useCallback(
    async (payload) => {
      const result = await registerMember(payload);
      if (result.ok) {
        setMember(result.member);
        if (bookingRedirect) {
          completeBookingRedirect();
        } else {
          setAuthModalOpen(false);
        }
      }
      return result;
    },
    [bookingRedirect, completeBookingRedirect]
  );

  const handleLogout = useCallback(async () => {
    await logoutMember();
    setMember(null);
    router.push("/");
  }, [router]);

  const handleUpdateProfile = useCallback(async (payload) => {
    const result = await updateMemberProfile(payload);
    if (result.ok) {
      setMember(result.member);
    }
    return result;
  }, []);

  const startBooking = useCallback(
    (courseSlug) => {
      const redirectPath = courseSlug
        ? `/training-registration?course=${encodeURIComponent(courseSlug)}`
        : "/training-registration";

      if (member) {
        router.push(redirectPath);
        return;
      }

      openAuthModal("login", redirectPath);
    },
    [member, openAuthModal, router]
  );

  const value = useMemo(
    () => ({
      member,
      ready,
      isLoggedIn: Boolean(member),
      openAuthModal,
      closeAuthModal,
      startBooking,
      login: handleLogin,
      register: handleRegister,
      logout: handleLogout,
      updateProfile: handleUpdateProfile,
    }),
    [
      member,
      ready,
      openAuthModal,
      closeAuthModal,
      startBooking,
      handleLogin,
      handleRegister,
      handleLogout,
      handleUpdateProfile,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginModal
        open={authModalOpen}
        initialView={authModalView}
        onClose={closeAuthModal}
        onLogin={handleLogin}
        onRegister={handleRegister}
        bookingHint={Boolean(bookingRedirect)}
      />
    </AuthContext.Provider>
  );
}
