import { Reservation, UserAccount, UserSession } from "@/app/types";

const USERS_KEY = "rf_users";
const SESSION_KEY = "rf_session";
const RESERVATIONS_KEY = "rf_reservations";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getUsers(): UserAccount[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as UserAccount[];
  } catch {
    return [];
  }
}

export function upsertUserAccount(account: UserAccount): { accountCreated: boolean } {
  if (!isBrowser()) return { accountCreated: false };

  const users = getUsers();
  const email = account.email.trim().toLowerCase();
  const existingIndex = users.findIndex((u) => u.email.toLowerCase() === email);

  if (existingIndex >= 0) {
    users[existingIndex] = {
      ...users[existingIndex],
      name: account.name,
      phone: account.phone,
    };
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { accountCreated: false };
  }

  users.push({ ...account, email });
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { accountCreated: true };
}

export function getCurrentSession(): UserSession | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as UserSession;
  } catch {
    return null;
  }
}

export function loginByEmail(email: string): boolean {
  if (!isBrowser()) return false;
  const normalized = email.trim().toLowerCase();
  const userExists = getUsers().some((u) => u.email.toLowerCase() === normalized);

  if (!userExists) return false;

  const session: UserSession = { email: normalized };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return true;
}

export function logout(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(SESSION_KEY);
}

export function forceLogin(email: string): void {
  if (!isBrowser()) return;
  const session: UserSession = { email: email.trim().toLowerCase() };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getReservations(): Reservation[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(RESERVATIONS_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as Reservation[];
  } catch {
    return [];
  }
}

export function saveReservation(reservation: Reservation): void {
  if (!isBrowser()) return;
  const reservations = getReservations();
  reservations.unshift(reservation);
  window.localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
}
