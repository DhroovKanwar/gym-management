import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from "recharts";

// ─── MOCK DATA ──────────────────────────────────────────────────────────────

const MEMBERS = [
  { id: 1, name: "Rahul Sharma", phone: "98765 43210", plan: "Yearly", startDate: "2025-08-01", expiryDate: "2026-07-31", status: "active", totalVisits: 142, avgWeeklyVisits: 4.2, photo: "RS", trainer: "Vikram" },
  { id: 2, name: "Priya Patel", phone: "98765 43211", plan: "Half-Yearly", startDate: "2025-05-15", expiryDate: "2025-11-14", status: "active", totalVisits: 89, avgWeeklyVisits: 3.5, photo: "PP", trainer: "Neha" },
  { id: 3, name: "Amit Verma", phone: "98765 43212", plan: "Quarterly", startDate: "2025-06-01", expiryDate: "2025-08-31", status: "active", totalVisits: 34, avgWeeklyVisits: 3.0, photo: "AV", trainer: "Vikram" },
  { id: 4, name: "Sneha Gupta", phone: "98765 43213", plan: "Monthly", startDate: "2025-07-15", expiryDate: "2025-08-14", status: "active", totalVisits: 12, avgWeeklyVisits: 4.0, photo: "SG", trainer: "Neha" },
  { id: 5, name: "Vikash Singh", phone: "98765 43214", plan: "Yearly", startDate: "2025-01-10", expiryDate: "2026-01-09", status: "active", totalVisits: 178, avgWeeklyVisits: 5.0, photo: "VS", trainer: "Vikram" },
  { id: 6, name: "Deepak Kumar", phone: "98765 43215", plan: "Half-Yearly", startDate: "2025-03-01", expiryDate: "2025-08-31", status: "active", totalVisits: 56, avgWeeklyVisits: 2.5, photo: "DK", trainer: "Raj" },
  { id: 7, name: "Anita Rao", phone: "98765 43216", plan: "Quarterly", startDate: "2025-05-20", expiryDate: "2025-08-19", status: "active", totalVisits: 28, avgWeeklyVisits: 3.0, photo: "AR", trainer: "Neha" },
  { id: 8, name: "Manish Joshi", phone: "98765 43217", plan: "Monthly", startDate: "2025-07-12", expiryDate: "2025-08-11", status: "expired", totalVisits: 8, avgWeeklyVisits: 2.0, photo: "MJ", trainer: "Raj" },
  { id: 9, name: "Kavita Nair", phone: "98765 43218", plan: "Yearly", startDate: "2025-02-01", expiryDate: "2026-01-31", status: "active", totalVisits: 156, avgWeeklyVisits: 4.8, photo: "KN", trainer: "Vikram" },
  { id: 10, name: "Rohit Malhotra", phone: "98765 43219", plan: "Half-Yearly", startDate: "2025-04-01", expiryDate: "2025-09-30", status: "active", totalVisits: 45, avgWeeklyVisits: 2.8, photo: "RM", trainer: "Raj" },
  { id: 11, name: "Pooja Desai", phone: "98765 43220", plan: "Quarterly", startDate: "2025-06-10", expiryDate: "2025-09-09", status: "active", totalVisits: 22, avgWeeklyVisits: 3.2, photo: "PD", trainer: "Neha" },
  { id: 12, name: "Suresh Reddy", phone: "98765 43221", plan: "Monthly", startDate: "2025-07-20", expiryDate: "2025-08-19", status: "active", totalVisits: 10, avgWeeklyVisits: 3.5, photo: "SR", trainer: "Vikram" },
  { id: 13, name: "Nisha Mehta", phone: "98765 43222", plan: "Yearly", startDate: "2025-03-15", expiryDate: "2026-03-14", status: "active", totalVisits: 112, avgWeeklyVisits: 3.8, photo: "NM", trainer: "Neha" },
  { id: 14, name: "Arjun Kapoor", phone: "98765 43223", plan: "Half-Yearly", startDate: "2025-05-01", expiryDate: "2025-10-31", status: "active", totalVisits: 67, avgWeeklyVisits: 4.5, photo: "AK", trainer: "Vikram" },
  { id: 15, name: "Meera Iyer", phone: "98765 43224", plan: "Quarterly", startDate: "2025-07-01", expiryDate: "2025-09-30", status: "active", totalVisits: 18, avgWeeklyVisits: 3.0, photo: "MI", trainer: "Raj" },
];

const AT_RISK_MEMBERS = [
  { id: 3, name: "Amit Verma", phone: "98765 43212", plan: "Quarterly", expiry: "2025-08-31", lastVisit: "2025-07-28", normalFreq: "3x/week", recentFreq: "0x in 15 days", riskLevel: "critical", reason: "Complete dropout — no visits in 15 days vs usual 3x/week pattern", absentDays: 15, lastFollowUp: null, trainer: "Vikram" },
  { id: 8, name: "Manish Joshi", phone: "98765 43217", plan: "Monthly", expiry: "2025-08-11", lastVisit: "2025-07-30", normalFreq: "2x/week", recentFreq: "0x in 13 days", riskLevel: "critical", reason: "Membership expired + no visits for 13 days", absentDays: 13, lastFollowUp: "2025-08-08", trainer: "Raj" },
  { id: 6, name: "Deepak Kumar", phone: "98765 43215", plan: "Half-Yearly", expiry: "2025-08-31", lastVisit: "2025-08-01", normalFreq: "2.5x/week", recentFreq: "0x in 11 days", riskLevel: "high", reason: "Went from 2-3 visits/week to zero — 11 day gap", absentDays: 11, lastFollowUp: null, trainer: "Raj" },
  { id: 4, name: "Sneha Gupta", phone: "98765 43213", plan: "Monthly", expiry: "2025-08-14", lastVisit: "2025-08-04", normalFreq: "4x/week", recentFreq: "1x last week", riskLevel: "high", reason: "Frequency dropped from 4x to 1x/week — membership expiring in 2 days", absentDays: 8, lastFollowUp: "2025-08-10", trainer: "Neha" },
  { id: 10, name: "Rohit Malhotra", phone: "98765 43219", plan: "Half-Yearly", expiry: "2025-09-30", lastVisit: "2025-08-05", normalFreq: "2.8x/week", recentFreq: "1x last week", riskLevel: "medium", reason: "Attendance declining — dropped from 3x to 1x/week over 3 weeks", absentDays: 7, lastFollowUp: null, trainer: "Raj" },
  { id: 7, name: "Anita Rao", phone: "98765 43216", plan: "Quarterly", expiry: "2025-08-19", lastVisit: "2025-08-06", normalFreq: "3x/week", recentFreq: "1x last week", riskLevel: "medium", reason: "Frequency halved — membership expiring in 7 days", absentDays: 6, lastFollowUp: null, trainer: "Neha" },
];

const EXPIRING_MEMBERSHIPS = [
  { id: 8, name: "Manish Joshi", plan: "Monthly", expiry: "2025-08-11", daysLeft: -1, status: "expired" },
  { id: 4, name: "Sneha Gupta", plan: "Monthly", expiry: "2025-08-14", daysLeft: 2, status: "expiring" },
  { id: 7, name: "Anita Rao", plan: "Quarterly", expiry: "2025-08-19", daysLeft: 7, status: "expiring" },
  { id: 12, name: "Suresh Reddy", plan: "Monthly", expiry: "2025-08-19", daysLeft: 7, status: "expiring" },
  { id: 3, name: "Amit Verma", plan: "Quarterly", expiry: "2025-08-31", daysLeft: 19, status: "upcoming" },
  { id: 6, name: "Deepak Kumar", plan: "Half-Yearly", expiry: "2025-08-31", daysLeft: 19, status: "upcoming" },
];

const TODAY_CHECKINS = [
  { id: 1, name: "Rahul Sharma", time: "06:12 AM", method: "QR Scan" },
  { id: 5, name: "Vikash Singh", time: "06:30 AM", method: "QR Scan" },
  { id: 9, name: "Kavita Nair", time: "07:05 AM", method: "QR Scan" },
  { id: 14, name: "Arjun Kapoor", time: "07:22 AM", method: "QR Scan" },
  { id: 2, name: "Priya Patel", time: "08:15 AM", method: "QR Scan" },
  { id: 11, name: "Pooja Desai", time: "08:45 AM", method: "Staff Assist" },
  { id: 13, name: "Nisha Mehta", time: "09:10 AM", method: "QR Scan" },
  { id: 15, name: "Meera Iyer", time: "09:30 AM", method: "QR Scan" },
];

const ATTENDANCE_TREND = [
  { day: "Mon", checkins: 11, label: "5 Aug" },
  { day: "Tue", checkins: 9, label: "6 Aug" },
  { day: "Wed", checkins: 12, label: "7 Aug" },
  { day: "Thu", checkins: 10, label: "8 Aug" },
  { day: "Fri", checkins: 8, label: "9 Aug" },
  { day: "Sat", checkins: 13, label: "10 Aug" },
  { day: "Sun", checkins: 5, label: "11 Aug" },
];

const WEEKLY_TREND = [
  { week: "W1 Jul", active: 14, atRisk: 2, checkins: 72 },
  { week: "W2 Jul", active: 14, atRisk: 2, checkins: 68 },
  { week: "W3 Jul", active: 13, atRisk: 3, checkins: 65 },
  { week: "W4 Jul", active: 13, atRisk: 4, checkins: 58 },
  { week: "W1 Aug", active: 12, atRisk: 5, checkins: 54 },
  { week: "W2 Aug", active: 11, atRisk: 6, checkins: 48 },
];

const PAYMENTS = [
  { id: 1, member: "Rahul Sharma", amount: 12000, type: "Renewal", plan: "Yearly", date: "2025-08-01", status: "paid" },
  { id: 2, member: "Priya Patel", amount: 4500, type: "Renewal", plan: "Half-Yearly", date: "2025-07-28", status: "paid" },
  { id: 3, member: "Vikash Singh", amount: 2000, type: "Add-on", plan: "PT 10 Sessions", date: "2025-08-05", status: "paid" },
  { id: 4, member: "Kavita Nair", amount: 1500, type: "Add-on", plan: "Diet Plan", date: "2025-08-03", status: "paid" },
  { id: 5, member: "Sneha Gupta", amount: 1200, type: "Renewal", plan: "Monthly", date: "2025-08-10", status: "pending" },
  { id: 6, member: "Manish Joshi", amount: 1200, type: "Renewal", plan: "Monthly", date: "2025-08-11", status: "overdue" },
];

const FOLLOW_UPS = [
  { id: 1, memberId: 8, member: "Manish Joshi", date: "2025-08-08", channel: "Call", outcome: "No response", notes: "Called twice, no pickup", staff: "Rajesh" },
  { id: 2, memberId: 4, member: "Sneha Gupta", date: "2025-08-10", channel: "WhatsApp", outcome: "Will return", notes: "Said she was busy with exams, will resume next week", staff: "Rajesh" },
];

const CHURN_REASONS = ["Timing issue", "Price", "Motivation", "Relocation", "Injury", "Other"];

const REVENUE_MONTHLY = [
  { month: "Mar", revenue: 45000 },
  { month: "Apr", revenue: 52000 },
  { month: "May", revenue: 48000 },
  { month: "Jun", revenue: 61000 },
  { month: "Jul", revenue: 55000 },
  { month: "Aug", revenue: 21200 },
];

// ─── ICONS (inline SVG to avoid deps) ──────────────────────────────────────

const Icon = ({ name, size = 20, className = "" }) => {
  const s = { width: size, height: size };
  const common = `${className}`;
  const icons = {
    dashboard: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="4" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="11" width="7" height="10" rx="1"/></svg>,
    users: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    alert: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    calendar: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    scan: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>,
    phone: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    message: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    rupee: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h2c3.5 0 6-2.5 6-5H6"/></svg>,
    chart: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    check: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    clock: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    x: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    search: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    chevronRight: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
    arrowUp: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>,
    arrowDown: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>,
    activity: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    user: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    creditCard: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
    membership: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
    followup: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
    logout: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    dumbbell: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 6.5h11v11h-11z" opacity="0"/><path d="M2 12h2m16 0h2M6 8v8M18 8v8M8 7v10h8V7z"/></svg>,
    eye: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    note: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    back: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
    filter: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    plus: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    menu: <svg style={s} className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  };
  return icons[name] || null;
};

// ─── UTILITY ────────────────────────────────────────────────────────────────

const fmt = (n) => n != null ? `₹${n.toLocaleString("en-IN")}` : "";
const daysUntil = (d) => { const diff = Math.ceil((new Date(d) - new Date("2025-08-12")) / 86400000); return diff; };

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────

const c = {
  bg: "#0C0E14",
  surface: "#141720",
  surfaceAlt: "#1B1F2B",
  border: "#252A38",
  borderLight: "#2F3545",
  textPrimary: "#ECEEF4",
  textSecondary: "#7C819A",
  textMuted: "#555A70",
  accent: "#F97316",
  accentSoft: "rgba(249,115,22,0.12)",
  success: "#22C55E",
  successSoft: "rgba(34,197,94,0.12)",
  warning: "#EAB308",
  warningSoft: "rgba(234,179,8,0.12)",
  danger: "#EF4444",
  dangerSoft: "rgba(239,68,68,0.12)",
  info: "#3B82F6",
  infoSoft: "rgba(59,130,246,0.12)",
};

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

const Badge = ({ text, color = "default" }) => {
  const colors = {
    critical: { bg: c.dangerSoft, color: c.danger },
    high: { bg: "rgba(239,68,68,0.08)", color: "#F87171" },
    medium: { bg: c.warningSoft, color: c.warning },
    low: { bg: c.infoSoft, color: c.info },
    active: { bg: c.successSoft, color: c.success },
    expired: { bg: c.dangerSoft, color: c.danger },
    expiring: { bg: c.warningSoft, color: c.warning },
    upcoming: { bg: c.infoSoft, color: c.info },
    paid: { bg: c.successSoft, color: c.success },
    pending: { bg: c.warningSoft, color: c.warning },
    overdue: { bg: c.dangerSoft, color: c.danger },
    default: { bg: c.surfaceAlt, color: c.textSecondary },
  };
  const s = colors[color] || colors.default;
  return (
    <span style={{ background: s.bg, color: s.color, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
      {text}
    </span>
  );
};

const KPICard = ({ icon, label, value, sub, trend, trendDir, accentColor }) => (
  <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px", display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ width: 36, height: 36, borderRadius: 8, background: accentColor || c.accentSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={18} className="" />
      </div>
      {trend != null && (
        <span style={{ fontSize: 12, fontWeight: 600, color: trendDir === "up" ? c.success : trendDir === "down" ? c.danger : c.textSecondary, display: "flex", alignItems: "center", gap: 2 }}>
          <Icon name={trendDir === "up" ? "arrowUp" : "arrowDown"} size={13} />
          {trend}
        </span>
      )}
    </div>
    <div style={{ fontSize: 26, fontWeight: 700, color: c.textPrimary, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 13, color: c.textSecondary, lineHeight: 1.3 }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: c.textMuted }}>{sub}</div>}
  </div>
);

const Avatar = ({ initials, size = 36, danger }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: danger ? c.dangerSoft : `linear-gradient(135deg, ${c.accent}, #FB923C)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.36, fontWeight: 700, color: danger ? c.danger : "#fff", flexShrink: 0 }}>
    {initials}
  </div>
);

const Btn = ({ children, variant = "default", onClick, small, style: sx = {} }) => {
  const base = { border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: small ? 12 : 13, display: "inline-flex", alignItems: "center", gap: 6, padding: small ? "6px 12px" : "9px 16px", transition: "all 0.15s", whiteSpace: "nowrap" };
  const vars = {
    primary: { background: c.accent, color: "#fff" },
    success: { background: c.success, color: "#fff" },
    danger: { background: c.dangerSoft, color: c.danger },
    ghost: { background: "transparent", color: c.textSecondary, border: `1px solid ${c.border}` },
    default: { background: c.surfaceAlt, color: c.textPrimary },
  };
  return <button onClick={onClick} style={{ ...base, ...vars[variant], ...sx }}>{children}</button>;
};

const Input = ({ placeholder, value, onChange, icon, style: sx = {} }) => (
  <div style={{ position: "relative", display: "flex", alignItems: "center", ...sx }}>
    {icon && <div style={{ position: "absolute", left: 12, color: c.textMuted, pointerEvents: "none" }}><Icon name={icon} size={16} /></div>}
    <input
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{ width: "100%", background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, padding: icon ? "9px 14px 9px 38px" : "9px 14px", color: c.textPrimary, fontSize: 13, outline: "none" }}
    />
  </div>
);

// ─── LOGIN SCREEN ───────────────────────────────────────────────────────────

const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState("owner@fitzone.in");
  const [pass, setPass] = useState("demo1234");
  return (
    <div style={{ background: c.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 400, padding: 24 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: `linear-gradient(135deg, ${c.accent}, #FB923C)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="dumbbell" size={24} className="" />
            </div>
            <span style={{ fontSize: 24, fontWeight: 800, color: c.textPrimary, letterSpacing: "-0.03em" }}>FitZone</span>
          </div>
          <div style={{ fontSize: 14, color: c.textSecondary, marginTop: 4 }}>Gym Management Dashboard</div>
          <div style={{ display: "inline-block", marginTop: 12, background: c.accentSoft, color: c.accent, padding: "5px 14px", borderRadius: 20, fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Sales Demo
          </div>
        </div>
        <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: c.textPrimary, marginBottom: 4 }}>Welcome back</div>
          <div style={{ fontSize: 13, color: c.textSecondary, marginBottom: 24 }}>Sign in to your gym dashboard</div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: c.textSecondary, display: "block", marginBottom: 6 }}>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, padding: "10px 14px", color: c.textPrimary, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: c.textSecondary, display: "block", marginBottom: 6 }}>Password</label>
            <input type="password" value={pass} onChange={e => setPass(e.target.value)} style={{ width: "100%", background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, padding: "10px 14px", color: c.textPrimary, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
          <button onClick={onLogin} style={{ width: "100%", padding: "12px", background: `linear-gradient(135deg, ${c.accent}, #EA580C)`, color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", letterSpacing: "-0.01em" }}>
            Sign In
          </button>
          <div style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: c.textMuted }}>
            Demo credentials are pre-filled
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SIDEBAR ────────────────────────────────────────────────────────────────

const navItems = [
  { id: "dashboard", icon: "dashboard", label: "Dashboard" },
  { id: "members", icon: "users", label: "Members" },
  { id: "attendance", icon: "scan", label: "Attendance" },
  { id: "at-risk", icon: "alert", label: "At-Risk", badge: 6 },
  { id: "followup", icon: "followup", label: "Follow-ups" },
  { id: "memberships", icon: "membership", label: "Memberships" },
  { id: "payments", icon: "creditCard", label: "Payments" },
  { id: "reports", icon: "chart", label: "Reports" },
];

const Sidebar = ({ active, onNav, collapsed, onToggle }) => (
  <div style={{
    width: collapsed ? 68 : 240, background: c.surface, borderRight: `1px solid ${c.border}`, display: "flex", flexDirection: "column",
    transition: "width 0.2s", flexShrink: 0, height: "100vh", position: "sticky", top: 0, overflow: "hidden", zIndex: 10,
  }}>
    <div style={{ padding: collapsed ? "20px 14px" : "20px 20px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${c.border}` }}>
      <div onClick={onToggle} style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg, ${c.accent}, #FB923C)`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
        <Icon name="dumbbell" size={20} />
      </div>
      {!collapsed && <div><div style={{ fontSize: 16, fontWeight: 800, color: c.textPrimary, letterSpacing: "-0.02em" }}>FitZone</div><div style={{ fontSize: 10, color: c.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Koramangala, BLR</div></div>}
    </div>
    <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
      {navItems.map(item => {
        const isActive = active === item.id;
        return (
          <button key={item.id} onClick={() => onNav(item.id)} style={{
            display: "flex", alignItems: "center", gap: 12, padding: collapsed ? "11px 0" : "11px 14px", borderRadius: 8,
            background: isActive ? c.accentSoft : "transparent", color: isActive ? c.accent : c.textSecondary,
            border: "none", cursor: "pointer", fontSize: 13, fontWeight: isActive ? 700 : 500, transition: "all 0.15s",
            justifyContent: collapsed ? "center" : "flex-start", position: "relative", width: "100%", textAlign: "left",
          }}>
            <Icon name={item.icon} size={19} />
            {!collapsed && <span style={{ flex: 1 }}>{item.label}</span>}
            {!collapsed && item.badge && <span style={{ background: c.danger, color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 10, minWidth: 18, textAlign: "center" }}>{item.badge}</span>}
          </button>
        );
      })}
    </nav>
    <div style={{ padding: "12px 8px", borderTop: `1px solid ${c.border}` }}>
      <button style={{ display: "flex", alignItems: "center", gap: 12, padding: collapsed ? "11px 0" : "11px 14px", borderRadius: 8, background: "transparent", color: c.textMuted, border: "none", cursor: "pointer", fontSize: 13, width: "100%", justifyContent: collapsed ? "center" : "flex-start" }}>
        <Icon name="logout" size={18} />{!collapsed && "Sign out"}
      </button>
    </div>
  </div>
);

// ─── TOP BAR ────────────────────────────────────────────────────────────────

const TopBar = ({ title, subtitle, onMenuToggle }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 28px", borderBottom: `1px solid ${c.border}`, background: c.surface, position: "sticky", top: 0, zIndex: 5 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <button onClick={onMenuToggle} style={{ background: "transparent", border: "none", color: c.textSecondary, cursor: "pointer", display: "flex", padding: 4 }}>
        <Icon name="menu" size={20} />
      </button>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: c.textPrimary, letterSpacing: "-0.02em" }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: c.textMuted, marginTop: 1 }}>{subtitle}</div>}
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ background: c.accentSoft, color: c.accent, padding: "5px 12px", borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>Demo Mode</div>
      <Avatar initials="RK" size={34} />
    </div>
  </div>
);

// ─── DASHBOARD ──────────────────────────────────────────────────────────────

const DashboardPage = ({ onNav }) => (
  <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
    {/* KPI Row */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: 16 }}>
      <KPICard icon="users" label="Active Members" value="14" sub="of 15 total" trend="93%" trendDir="up" accentColor={c.accentSoft} />
      <KPICard icon="scan" label="Today's Check-ins" value="8" sub="53% attendance" trend="8%" trendDir="up" accentColor={c.successSoft} />
      <KPICard icon="alert" label="Members At Risk" value="6" sub="4 not contacted" trend="2 new" trendDir="down" accentColor={c.dangerSoft} />
      <KPICard icon="calendar" label="Expiring Soon" value="4" sub="within 7 days" accentColor={c.warningSoft} />
      <KPICard icon="rupee" label="Today's Revenue" value={fmt(3200)} sub="2 payments" trend="12%" trendDir="up" accentColor={c.infoSoft} />
    </div>

    {/* Charts Row */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>Attendance This Week</div>
          <div style={{ fontSize: 11, color: c.textMuted }}>5 – 11 Aug</div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={ATTENDANCE_TREND} barSize={28} barGap={4}>
            <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={24} />
            <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} cursor={{ fill: "rgba(249,115,22,0.06)" }} />
            <Bar dataKey="checkins" fill={c.accent} radius={[4, 4, 0, 0]} name="Check-ins" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>Risk Trend (Weekly)</div>
          <div style={{ display: "flex", gap: 14, fontSize: 11 }}>
            <span style={{ color: c.success }}>● Active</span>
            <span style={{ color: c.danger }}>● At Risk</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={WEEKLY_TREND}>
            <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: c.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={24} />
            <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} />
            <Area type="monotone" dataKey="active" stroke={c.success} fill={c.successSoft} strokeWidth={2} name="Active" />
            <Area type="monotone" dataKey="atRisk" stroke={c.danger} fill={c.dangerSoft} strokeWidth={2} name="At Risk" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>

    {/* At-Risk Preview + Expiring */}
    <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16 }}>
      {/* At-Risk Preview */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>At-Risk Members</div>
          <button onClick={() => onNav("at-risk")} style={{ background: "transparent", border: "none", color: c.accent, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            View all <Icon name="chevronRight" size={14} />
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {AT_RISK_MEMBERS.slice(0, 4).map(m => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${c.border}` }}>
              <Avatar initials={m.name.split(" ").map(w => w[0]).join("")} size={34} danger={m.riskLevel === "critical"} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{m.name}</div>
                <div style={{ fontSize: 11, color: c.textMuted, marginTop: 1 }}>{m.reason.split("—")[0]}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <Badge text={m.riskLevel} color={m.riskLevel} />
                <div style={{ fontSize: 10, color: c.textMuted, marginTop: 4 }}>{m.absentDays}d absent</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expiring Memberships */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 16 }}>Expiring Memberships</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {EXPIRING_MEMBERSHIPS.slice(0, 5).map(m => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 0", borderBottom: `1px solid ${c.border}` }}>
              <Avatar initials={m.name.split(" ").map(w => w[0]).join("")} size={30} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{m.name}</div>
                <div style={{ fontSize: 11, color: c.textMuted }}>{m.plan} · {m.expiry}</div>
              </div>
              <Badge text={m.daysLeft <= 0 ? "Expired" : `${m.daysLeft}d left`} color={m.status} />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Today's Check-ins */}
    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>Today's Check-ins</div>
        <button onClick={() => onNav("attendance")} style={{ background: "transparent", border: "none", color: c.accent, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
          View all <Icon name="chevronRight" size={14} />
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 8 }}>
        {TODAY_CHECKINS.map(ch => (
          <div key={ch.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: c.surfaceAlt, borderRadius: 8 }}>
            <Avatar initials={ch.name.split(" ").map(w => w[0]).join("")} size={30} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{ch.name}</div>
              <div style={{ fontSize: 11, color: c.textMuted }}>{ch.time} · {ch.method}</div>
            </div>
            <Icon name="check" size={16} className="" style={{ color: c.success }} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── AT-RISK PAGE ───────────────────────────────────────────────────────────

const AtRiskPage = ({ onNav }) => {
  const [filter, setFilter] = useState("all");
  const [selectedMember, setSelectedMember] = useState(null);
  const [followUpModal, setFollowUpModal] = useState(null);
  const [toast, setToast] = useState(null);

  const filtered = filter === "all" ? AT_RISK_MEMBERS : AT_RISK_MEMBERS.filter(m => m.riskLevel === filter);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  return (
    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
      {toast && (
        <div style={{ position: "fixed", bottom: 28, right: 28, background: c.success, color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600, zIndex: 100, boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontSize: 14, color: c.textSecondary, marginBottom: 2 }}>Members whose attendance has declined compared to their normal pattern</div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["all", "critical", "high", "medium"].map(f => (
            <Btn key={f} small variant={filter === f ? "primary" : "ghost"} onClick={() => setFilter(f)}>
              {f === "all" ? `All (${AT_RISK_MEMBERS.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${AT_RISK_MEMBERS.filter(m => m.riskLevel === f).length})`}
            </Btn>
          ))}
        </div>
      </div>

      {/* Risk Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(m => (
          <div key={m.id} style={{ background: c.surface, border: `1px solid ${m.riskLevel === "critical" ? "rgba(239,68,68,0.25)" : c.border}`, borderRadius: 12, padding: "18px 22px", transition: "border-color 0.2s" }}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
              <Avatar initials={m.name.split(" ").map(w => w[0]).join("")} size={42} danger={m.riskLevel === "critical"} />
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: c.textPrimary }}>{m.name}</span>
                  <Badge text={m.riskLevel} color={m.riskLevel} />
                  {!m.lastFollowUp && <span style={{ fontSize: 10, color: c.danger, fontWeight: 600 }}>NOT CONTACTED</span>}
                </div>
                <div style={{ fontSize: 13, color: c.textSecondary, marginBottom: 10, lineHeight: 1.5 }}>{m.reason}</div>
                <div style={{ display: "flex", gap: 20, flexWrap: "wrap", fontSize: 12, color: c.textMuted }}>
                  <span><strong style={{ color: c.textSecondary }}>Last Visit:</strong> {m.lastVisit}</span>
                  <span><strong style={{ color: c.textSecondary }}>Normal:</strong> {m.normalFreq}</span>
                  <span><strong style={{ color: c.textSecondary }}>Recent:</strong> <span style={{ color: c.danger }}>{m.recentFreq}</span></span>
                  <span><strong style={{ color: c.textSecondary }}>Plan:</strong> {m.plan} · Exp {m.expiry}</span>
                  <span><strong style={{ color: c.textSecondary }}>Trainer:</strong> {m.trainer}</span>
                </div>
                {m.lastFollowUp && (
                  <div style={{ marginTop: 8, fontSize: 11, color: c.textMuted }}>
                    Last contacted: {m.lastFollowUp}
                  </div>
                )}
              </div>
              <div style={{ display: "flex", gap: 6, flexShrink: 0, flexWrap: "wrap" }}>
                <Btn small variant="primary" onClick={() => showToast(`Demo: Calling ${m.name}...`)}><Icon name="phone" size={14} /> Call</Btn>
                <Btn small variant="success" onClick={() => showToast(`Demo: Opening WhatsApp for ${m.name}`)}><Icon name="message" size={14} /> WhatsApp</Btn>
                <Btn small variant="ghost" onClick={() => setFollowUpModal(m)}><Icon name="note" size={14} /> Follow-up</Btn>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Follow-up Modal */}
      {followUpModal && <FollowUpModal member={followUpModal} onClose={() => setFollowUpModal(null)} onSave={(data) => { showToast(`Follow-up saved for ${followUpModal.name}`); setFollowUpModal(null); }} />}
    </div>
  );
};

// ─── FOLLOW-UP MODAL ────────────────────────────────────────────────────────

const FollowUpModal = ({ member, onClose, onSave }) => {
  const [channel, setChannel] = useState("Call");
  const [outcome, setOutcome] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 16 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, width: "100%", maxWidth: 480, maxHeight: "90vh", overflow: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: c.textPrimary }}>Log Follow-up</div>
            <div style={{ fontSize: 13, color: c.textSecondary, marginTop: 2 }}>{member.name} · {member.absentDays} days absent</div>
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", color: c.textMuted, cursor: "pointer" }}><Icon name="x" size={20} /></button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: c.textSecondary, display: "block", marginBottom: 6 }}>Contact Channel</label>
            <div style={{ display: "flex", gap: 6 }}>
              {["Call", "WhatsApp", "In-person", "SMS"].map(ch => (
                <Btn key={ch} small variant={channel === ch ? "primary" : "ghost"} onClick={() => setChannel(ch)}>{ch}</Btn>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: c.textSecondary, display: "block", marginBottom: 6 }}>Outcome</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Will return", "Not interested", "No response", "Requested pause", "Needs help"].map(o => (
                <Btn key={o} small variant={outcome === o ? "primary" : "ghost"} onClick={() => setOutcome(o)}>{o}</Btn>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: c.textSecondary, display: "block", marginBottom: 6 }}>Churn Reason (if applicable)</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {CHURN_REASONS.map(r => (
                <Btn key={r} small variant={reason === r ? "danger" : "ghost"} onClick={() => setReason(reason === r ? "" : r)}>{r}</Btn>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: c.textSecondary, display: "block", marginBottom: 6 }}>Notes</label>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add notes about the conversation..." rows={3} style={{ width: "100%", background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, padding: "10px 14px", color: c.textPrimary, fontSize: 13, outline: "none", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
            <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
            <Btn variant="primary" onClick={() => onSave({ channel, outcome, reason, notes })}>Save Follow-up</Btn>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── MEMBERS PAGE ───────────────────────────────────────────────────────────

const MembersPage = ({ onNav, onSelectMember }) => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const membersWithRisk = MEMBERS.map(m => {
    const risk = AT_RISK_MEMBERS.find(r => r.id === m.id);
    return { ...m, riskLevel: risk?.riskLevel || null };
  });

  const filtered = membersWithRisk.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.phone.includes(search);
    const matchStatus = statusFilter === "all" || m.status === statusFilter || (statusFilter === "at-risk" && m.riskLevel);
    return matchSearch && matchStatus;
  });

  return (
    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <Input placeholder="Search by name or phone..." value={search} onChange={e => setSearch(e.target.value)} icon="search" style={{ width: 280 }} />
        <div style={{ display: "flex", gap: 6 }}>
          {["all", "active", "expired", "at-risk"].map(f => (
            <Btn key={f} small variant={statusFilter === f ? "primary" : "ghost"} onClick={() => setStatusFilter(f)}>
              {f === "all" ? "All" : f === "at-risk" ? "At Risk" : f.charAt(0).toUpperCase() + f.slice(1)}
            </Btn>
          ))}
        </div>
      </div>

      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${c.border}` }}>
                {["Member", "Phone", "Plan", "Start", "Expiry", "Visits", "Status", "Risk", ""].map(h => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id} style={{ borderBottom: `1px solid ${c.border}`, cursor: "pointer" }} onClick={() => onSelectMember(m.id)}>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar initials={m.photo} size={30} danger={m.riskLevel === "critical"} />
                      <span style={{ fontWeight: 600, color: c.textPrimary }}>{m.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", color: c.textSecondary }}>{m.phone}</td>
                  <td style={{ padding: "12px 16px", color: c.textSecondary }}>{m.plan}</td>
                  <td style={{ padding: "12px 16px", color: c.textMuted }}>{m.startDate}</td>
                  <td style={{ padding: "12px 16px", color: c.textMuted }}>{m.expiryDate}</td>
                  <td style={{ padding: "12px 16px", color: c.textSecondary }}>{m.totalVisits}</td>
                  <td style={{ padding: "12px 16px" }}><Badge text={m.status} color={m.status} /></td>
                  <td style={{ padding: "12px 16px" }}>{m.riskLevel ? <Badge text={m.riskLevel} color={m.riskLevel} /> : <span style={{ color: c.textMuted, fontSize: 11 }}>—</span>}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <button style={{ background: "transparent", border: "none", color: c.accent, cursor: "pointer" }}><Icon name="chevronRight" size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ─── MEMBER PROFILE PAGE ────────────────────────────────────────────────────

const MemberProfilePage = ({ memberId, onBack }) => {
  const member = MEMBERS.find(m => m.id === memberId);
  const risk = AT_RISK_MEMBERS.find(r => r.id === memberId);
  const memberFollowUps = FOLLOW_UPS.filter(f => f.memberId === memberId);
  const memberPayments = PAYMENTS.filter(p => p.member === member?.name);

  if (!member) return <div style={{ padding: 28, color: c.textSecondary }}>Member not found</div>;

  const attendanceData = [
    { week: "W1 Jul", visits: member.avgWeeklyVisits },
    { week: "W2 Jul", visits: member.avgWeeklyVisits - 0.2 },
    { week: "W3 Jul", visits: risk ? Math.max(member.avgWeeklyVisits - 1, 1) : member.avgWeeklyVisits + 0.1 },
    { week: "W4 Jul", visits: risk ? Math.max(member.avgWeeklyVisits - 2, 0.5) : member.avgWeeklyVisits },
    { week: "W1 Aug", visits: risk ? Math.max(member.avgWeeklyVisits - 2.5, 0) : member.avgWeeklyVisits + 0.3 },
    { week: "W2 Aug", visits: risk ? 0 : member.avgWeeklyVisits },
  ];

  return (
    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
      <button onClick={onBack} style={{ background: "transparent", border: "none", color: c.textSecondary, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13, padding: 0 }}>
        <Icon name="back" size={16} /> Back to Members
      </button>

      {/* Profile Header */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: 24, display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
        <Avatar initials={member.photo} size={56} danger={risk?.riskLevel === "critical"} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: c.textPrimary }}>{member.name}</span>
            <Badge text={member.status} color={member.status} />
            {risk && <Badge text={risk.riskLevel + " risk"} color={risk.riskLevel} />}
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 8, fontSize: 13, color: c.textSecondary, flexWrap: "wrap" }}>
            <span>{member.phone}</span>
            <span>{member.plan} Plan</span>
            <span>Trainer: {member.trainer}</span>
            <span>Joined: {member.startDate}</span>
          </div>
          {risk && <div style={{ marginTop: 10, padding: "8px 14px", background: c.dangerSoft, borderRadius: 8, fontSize: 12, color: c.danger }}>{risk.reason}</div>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Membership Card */}
        <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Membership</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 13 }}>
            <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Plan</div><div style={{ color: c.textPrimary, fontWeight: 600 }}>{member.plan}</div></div>
            <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Status</div><Badge text={member.status} color={member.status} /></div>
            <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Start Date</div><div style={{ color: c.textSecondary }}>{member.startDate}</div></div>
            <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Expiry Date</div><div style={{ color: c.textSecondary }}>{member.expiryDate}</div></div>
          </div>
        </div>

        {/* Attendance Summary */}
        <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Attendance</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 13 }}>
            <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Total Visits</div><div style={{ color: c.textPrimary, fontWeight: 600, fontSize: 20 }}>{member.totalVisits}</div></div>
            <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Avg/Week</div><div style={{ color: c.textPrimary, fontWeight: 600, fontSize: 20 }}>{member.avgWeeklyVisits}</div></div>
            {risk && <>
              <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Days Absent</div><div style={{ color: c.danger, fontWeight: 700, fontSize: 20 }}>{risk.absentDays}</div></div>
              <div><div style={{ color: c.textMuted, fontSize: 11, marginBottom: 2 }}>Recent</div><div style={{ color: c.danger, fontWeight: 600 }}>{risk.recentFreq}</div></div>
            </>}
          </div>
        </div>
      </div>

      {/* Attendance Trend */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Attendance Trend</div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={attendanceData}>
            <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={24} />
            <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} />
            <Area type="monotone" dataKey="visits" stroke={risk ? c.danger : c.accent} fill={risk ? c.dangerSoft : c.accentSoft} strokeWidth={2} name="Visits/week" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Payment History + Follow-ups */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Payment History</div>
          {memberPayments.length === 0 ? (
            <div style={{ color: c.textMuted, fontSize: 13, padding: "20px 0", textAlign: "center" }}>No payments recorded</div>
          ) : memberPayments.map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${c.border}` }}>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{p.type} — {p.plan}</div><div style={{ fontSize: 11, color: c.textMuted }}>{p.date}</div></div>
              <div style={{ textAlign: "right" }}><div style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{fmt(p.amount)}</div><Badge text={p.status} color={p.status} /></div>
            </div>
          ))}
        </div>
        <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Follow-up History</div>
          {memberFollowUps.length === 0 ? (
            <div style={{ color: c.textMuted, fontSize: 13, padding: "20px 0", textAlign: "center" }}>No follow-ups recorded</div>
          ) : memberFollowUps.map(f => (
            <div key={f.id} style={{ padding: "10px 0", borderBottom: `1px solid ${c.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{f.channel} — {f.outcome}</span><span style={{ fontSize: 11, color: c.textMuted }}>{f.date}</span></div>
              <div style={{ fontSize: 12, color: c.textSecondary, marginTop: 4 }}>{f.notes}</div>
              <div style={{ fontSize: 11, color: c.textMuted, marginTop: 2 }}>by {f.staff}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── ATTENDANCE PAGE ────────────────────────────────────────────────────────

const AttendancePage = () => {
  const [search, setSearch] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  return (
    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
      {toast && <div style={{ position: "fixed", bottom: 28, right: 28, background: c.success, color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600, zIndex: 100, boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>{toast}</div>}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <Input placeholder="Search member..." value={search} onChange={e => setSearch(e.target.value)} icon="search" style={{ width: 280 }} />
        <div style={{ display: "flex", gap: 8 }}>
          <Btn variant="primary" onClick={() => setShowQR(true)}><Icon name="scan" size={16} /> Demo QR Check-in</Btn>
          <Btn variant="ghost"><Icon name="plus" size={16} /> Staff Check-in</Btn>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
        <KPICard icon="scan" label="Today" value="8" sub="check-ins" accentColor={c.successSoft} />
        <KPICard icon="users" label="This Week" value="48" sub="total visits" accentColor={c.accentSoft} />
        <KPICard icon="activity" label="Avg Daily" value="9.7" sub="last 7 days" accentColor={c.infoSoft} />
      </div>

      {/* Attendance Chart */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>This Week</div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={ATTENDANCE_TREND} barSize={32}>
            <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={24} />
            <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} />
            <Bar dataKey="checkins" fill={c.accent} radius={[4, 4, 0, 0]} name="Check-ins" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Today's List */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "16px 22px", borderBottom: `1px solid ${c.border}`, fontSize: 14, fontWeight: 700, color: c.textPrimary }}>Today's Check-ins — 12 Aug</div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${c.border}` }}>
              {["Member", "Time", "Method", ""].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TODAY_CHECKINS.filter(ch => !search || ch.name.toLowerCase().includes(search.toLowerCase())).map(ch => (
              <tr key={ch.id} style={{ borderBottom: `1px solid ${c.border}` }}>
                <td style={{ padding: "10px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar initials={ch.name.split(" ").map(w => w[0]).join("")} size={28} />
                    <span style={{ fontWeight: 600, color: c.textPrimary }}>{ch.name}</span>
                  </div>
                </td>
                <td style={{ padding: "10px 16px", color: c.textSecondary }}>{ch.time}</td>
                <td style={{ padding: "10px 16px" }}><Badge text={ch.method} color={ch.method === "QR Scan" ? "active" : "default"} /></td>
                <td style={{ padding: "10px 16px", color: c.success }}><Icon name="check" size={16} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* QR Demo Modal */}
      {showQR && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }} onClick={() => setShowQR(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 16, padding: 32, textAlign: "center", maxWidth: 360 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: c.textPrimary, marginBottom: 4 }}>QR Check-in Demo</div>
            <div style={{ fontSize: 12, color: c.textMuted, marginBottom: 20 }}>Member would scan this at the gym entrance</div>
            <div style={{ width: 200, height: 200, margin: "0 auto 20px", background: "#fff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 2, width: 140 }}>
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} style={{ width: "100%", paddingBottom: "100%", background: Math.random() > 0.45 ? "#000" : "#fff", borderRadius: 1 }} />
                ))}
              </div>
              <div style={{ fontSize: 9, color: "#666", fontWeight: 600 }}>DEMO QR CODE</div>
            </div>
            <Btn variant="primary" onClick={() => { setShowQR(false); showToast("Demo: Check-in recorded!"); }}>
              <Icon name="check" size={16} /> Simulate Check-in
            </Btn>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── FOLLOW-UPS PAGE ────────────────────────────────────────────────────────

const FollowUpsPage = () => {
  const [toast, setToast] = useState(null);
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const pendingFollowUps = AT_RISK_MEMBERS.filter(m => !m.lastFollowUp);
  const completedFollowUps = FOLLOW_UPS;

  return (
    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
      {toast && <div style={{ position: "fixed", bottom: 28, right: 28, background: c.success, color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600, zIndex: 100, boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>{toast}</div>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
        <KPICard icon="alert" label="Pending Follow-ups" value={pendingFollowUps.length} accentColor={c.dangerSoft} />
        <KPICard icon="check" label="Completed" value={completedFollowUps.length} accentColor={c.successSoft} />
        <KPICard icon="phone" label="Contact Rate" value="33%" sub="2 of 6 contacted" accentColor={c.warningSoft} />
      </div>

      {/* Pending */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Pending Follow-ups</div>
        {pendingFollowUps.map(m => (
          <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${c.border}` }}>
            <Avatar initials={m.name.split(" ").map(w => w[0]).join("")} size={34} danger={m.riskLevel === "critical"} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{m.name}</span><Badge text={m.riskLevel} color={m.riskLevel} /></div>
              <div style={{ fontSize: 11, color: c.textMuted, marginTop: 2 }}>{m.absentDays} days absent · Last visit: {m.lastVisit}</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <Btn small variant="primary" onClick={() => showToast(`Demo: Calling ${m.name}...`)}><Icon name="phone" size={14} /></Btn>
              <Btn small variant="success" onClick={() => showToast(`Demo: WhatsApp sent to ${m.name}`)}><Icon name="message" size={14} /></Btn>
            </div>
          </div>
        ))}
      </div>

      {/* Completed */}
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Completed Follow-ups</div>
        {completedFollowUps.map(f => (
          <div key={f.id} style={{ padding: "12px 0", borderBottom: `1px solid ${c.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Avatar initials={f.member.split(" ").map(w => w[0]).join("")} size={30} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{f.member}</div>
                  <div style={{ fontSize: 11, color: c.textMuted }}>{f.channel} · {f.date} · by {f.staff}</div>
                </div>
              </div>
              <Badge text={f.outcome} color={f.outcome === "Will return" ? "active" : "default"} />
            </div>
            {f.notes && <div style={{ fontSize: 12, color: c.textSecondary, marginTop: 6, paddingLeft: 40 }}>{f.notes}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── MEMBERSHIPS PAGE ───────────────────────────────────────────────────────

const MembershipsPage = () => (
  <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
      <KPICard icon="users" label="Active" value="14" accentColor={c.successSoft} />
      <KPICard icon="alert" label="Expiring (7d)" value="4" accentColor={c.warningSoft} />
      <KPICard icon="x" label="Expired" value="1" accentColor={c.dangerSoft} />
    </div>

    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Expiring & Expired Memberships</div>
      {EXPIRING_MEMBERSHIPS.map(m => (
        <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${c.border}` }}>
          <Avatar initials={m.name.split(" ").map(w => w[0]).join("")} size={34} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: c.textPrimary }}>{m.name}</div>
            <div style={{ fontSize: 11, color: c.textMuted }}>{m.plan} · Expires: {m.expiry}</div>
          </div>
          <Badge text={m.daysLeft <= 0 ? "Expired" : `${m.daysLeft} days left`} color={m.status} />
          <Btn small variant="ghost">Send Reminder</Btn>
        </div>
      ))}
    </div>

    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Plans</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
        {[{ name: "Monthly", price: 1200, members: 3 }, { name: "Quarterly", price: 3000, members: 4 }, { name: "Half-Yearly", price: 4500, members: 4 }, { name: "Yearly", price: 8000, members: 4 }].map(p => (
          <div key={p.name} style={{ background: c.surfaceAlt, borderRadius: 10, padding: "16px 18px", border: `1px solid ${c.border}` }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary }}>{p.name}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: c.accent, marginTop: 4 }}>{fmt(p.price)}</div>
            <div style={{ fontSize: 11, color: c.textMuted, marginTop: 4 }}>{p.members} active members</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── PAYMENTS PAGE ──────────────────────────────────────────────────────────

const PaymentsPage = () => (
  <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
      <KPICard icon="rupee" label="This Month" value={fmt(21200)} accentColor={c.successSoft} />
      <KPICard icon="clock" label="Pending" value={fmt(1200)} accentColor={c.warningSoft} />
      <KPICard icon="alert" label="Overdue" value={fmt(1200)} accentColor={c.dangerSoft} />
    </div>

    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 4 }}>Revenue Trend</div>
      <div style={{ fontSize: 11, color: c.textMuted, marginBottom: 14 }}>Last 6 months</div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={REVENUE_MONTHLY} barSize={32}>
          <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={36} tickFormatter={v => `₹${v / 1000}k`} />
          <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} formatter={v => fmt(v)} />
          <Bar dataKey="revenue" fill={c.accent} radius={[4, 4, 0, 0]} name="Revenue" />
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, overflow: "hidden" }}>
      <div style={{ padding: "16px 22px", borderBottom: `1px solid ${c.border}`, fontSize: 14, fontWeight: 700, color: c.textPrimary }}>Recent Transactions</div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${c.border}` }}>
            {["Member", "Type", "Plan", "Amount", "Date", "Status"].map(h => (
              <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PAYMENTS.map(p => (
            <tr key={p.id} style={{ borderBottom: `1px solid ${c.border}` }}>
              <td style={{ padding: "10px 16px", fontWeight: 600, color: c.textPrimary }}>{p.member}</td>
              <td style={{ padding: "10px 16px", color: c.textSecondary }}>{p.type}</td>
              <td style={{ padding: "10px 16px", color: c.textMuted }}>{p.plan}</td>
              <td style={{ padding: "10px 16px", fontWeight: 600, color: c.textPrimary }}>{fmt(p.amount)}</td>
              <td style={{ padding: "10px 16px", color: c.textMuted }}>{p.date}</td>
              <td style={{ padding: "10px 16px" }}><Badge text={p.status} color={p.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ─── REPORTS PAGE ───────────────────────────────────────────────────────────

const ReportsPage = () => (
  <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Weekly Check-in Trend</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={WEEKLY_TREND}>
            <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: c.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
            <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} />
            <Line type="monotone" dataKey="checkins" stroke={c.accent} strokeWidth={2.5} dot={{ fill: c.accent, r: 4 }} name="Check-ins" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Active vs At-Risk Members</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={WEEKLY_TREND} barSize={20}>
            <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: c.textMuted, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
            <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} />
            <Bar dataKey="active" fill={c.success} radius={[3, 3, 0, 0]} name="Active" />
            <Bar dataKey="atRisk" fill={c.danger} radius={[3, 3, 0, 0]} name="At Risk" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Revenue (6 months)</div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={REVENUE_MONTHLY}>
            <CartesianGrid stroke={c.border} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: c.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} width={36} tickFormatter={v => `₹${v / 1000}k`} />
            <Tooltip contentStyle={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: 8, fontSize: 12, color: c.textPrimary }} formatter={v => fmt(v)} />
            <Area type="monotone" dataKey="revenue" stroke={c.accent} fill={c.accentSoft} strokeWidth={2} name="Revenue" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>Membership Expiry Forecast</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
          {[{ label: "Expired", count: 1, color: c.danger, pct: 7 }, { label: "Expiring in 7 days", count: 4, color: c.warning, pct: 27 }, { label: "Expiring in 30 days", count: 6, color: c.info, pct: 40 }, { label: "Safe (30+ days)", count: 9, color: c.success, pct: 60 }].map(r => (
            <div key={r.label}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: c.textSecondary }}>{r.label}</span>
                <span style={{ color: c.textPrimary, fontWeight: 600 }}>{r.count}</span>
              </div>
              <div style={{ height: 6, background: c.surfaceAlt, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${r.pct}%`, background: r.color, borderRadius: 3, transition: "width 0.5s" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 12, padding: "20px 22px" }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: c.textPrimary, marginBottom: 14 }}>At-Risk Summary</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
        {[{ label: "Critical", count: 2, color: c.danger }, { label: "High", count: 2, color: "#F87171" }, { label: "Medium", count: 2, color: c.warning }, { label: "Contacted", count: 2, color: c.success }, { label: "Not Contacted", count: 4, color: c.textMuted }].map(r => (
          <div key={r.label} style={{ background: c.surfaceAlt, borderRadius: 10, padding: "14px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: r.color }}>{r.count}</div>
            <div style={{ fontSize: 12, color: c.textSecondary, marginTop: 2 }}>{r.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── APP SHELL ──────────────────────────────────────────────────────────────

const pageTitles = {
  dashboard: ["Dashboard", "12 August 2025 · FitZone Koramangala"],
  members: ["Members", "15 registered members"],
  attendance: ["Attendance", "QR check-in and history"],
  "at-risk": ["At-Risk Members", "6 members with declining attendance"],
  followup: ["Follow-ups", "Contact and recovery tracking"],
  memberships: ["Memberships", "Plans and expiry management"],
  payments: ["Payments", "Revenue and transactions"],
  reports: ["Reports", "Attendance, retention and revenue analytics"],
};

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />;

  const handleNav = (p) => { setPage(p); setSelectedMember(null); };
  const [title, subtitle] = pageTitles[page] || ["", ""];

  const renderPage = () => {
    if (selectedMember) return <MemberProfilePage memberId={selectedMember} onBack={() => setSelectedMember(null)} />;
    switch (page) {
      case "dashboard": return <DashboardPage onNav={handleNav} />;
      case "members": return <MembersPage onNav={handleNav} onSelectMember={setSelectedMember} />;
      case "attendance": return <AttendancePage />;
      case "at-risk": return <AtRiskPage onNav={handleNav} />;
      case "followup": return <FollowUpsPage />;
      case "memberships": return <MembershipsPage />;
      case "payments": return <PaymentsPage />;
      case "reports": return <ReportsPage />;
      default: return <DashboardPage onNav={handleNav} />;
    }
  };

  return (
    <div style={{ display: "flex", fontFamily: "'Inter', system-ui, -apple-system, sans-serif", background: c.bg, color: c.textPrimary, minHeight: "100vh", fontSize: 14 }}>
      <Sidebar active={page} onNav={handleNav} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar title={selectedMember ? "Member Profile" : title} subtitle={selectedMember ? "" : subtitle} onMenuToggle={() => setCollapsed(!collapsed)} />
        <div style={{ flex: 1, overflowY: "auto" }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
