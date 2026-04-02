import type { Transaction } from '../types/finance';

/** 25 diversified transactions (reduced + optimized) */
export const seedTransactions: Transaction[] = [
  // ── October 2025 ──────────────────────────────────────
  { id: 'txn-A101', date: '2025-10-14', description: 'Monthly salary - Axis Bank', amount: 64000, kind: 'income', category: 'Salary' },
  { id: 'txn-A102', date: '2025-10-05', description: 'Dinner at local restaurant', amount: 720, kind: 'expense', category: 'Food & Dining' },
  { id: 'txn-A103', date: '2025-10-09', description: 'Auto fare (daily commute)', amount: 180, kind: 'expense', category: 'Transport' },
  { id: 'txn-A105', date: '2025-10-19', description: 'Electricity charges', amount: 1750, kind: 'expense', category: 'Utilities' },

  // ── November 2025 ─────────────────────────────────────
  { id: 'txn-B201', date: '2025-11-14', description: 'Monthly salary - Axis Bank', amount: 65000, kind: 'income', category: 'Salary' },
  { id: 'txn-B202', date: '2025-11-03', description: 'Weekly grocery shopping', amount: 2300, kind: 'expense', category: 'Food & Dining' },
  { id: 'txn-B204', date: '2025-11-11', description: 'UI design freelance payment', amount: 17500, kind: 'income', category: 'Freelance' },
  { id: 'txn-B206', date: '2025-11-21', description: 'Gas bill payment', amount: 920, kind: 'expense', category: 'Utilities' },
  { id: 'txn-B207', date: '2025-11-29', description: 'Dental consultation', amount: 1400, kind: 'expense', category: 'Healthcare' },

  // ── December 2025 ─────────────────────────────────────
  { id: 'txn-C301', date: '2025-12-15', description: 'Monthly salary - Axis Bank', amount: 67000, kind: 'income', category: 'Salary' },
  { id: 'txn-C303', date: '2025-12-10', description: 'Fuel refill', amount: 2600, kind: 'expense', category: 'Transport' },
  { id: 'txn-C304', date: '2025-12-13', description: 'Smartwatch purchase', amount: 8200, kind: 'expense', category: 'Shopping' },
  { id: 'txn-C306', date: '2025-12-23', description: 'Cinema tickets', amount: 700, kind: 'expense', category: 'Entertainment' },
  { id: 'txn-C307', date: '2025-12-29', description: 'Dividend payout (mutual funds)', amount: 3900, kind: 'income', category: 'Investment Returns' },

  // ── January 2026 ──────────────────────────────────────
  { id: 'txn-D401', date: '2026-01-14', description: 'Monthly salary - Axis Bank', amount: 69000, kind: 'income', category: 'Salary' },
  { id: 'txn-D402', date: '2026-01-05', description: 'Pizza night with friends', amount: 950, kind: 'expense', category: 'Food & Dining' },
  { id: 'txn-D404', date: '2026-01-16', description: 'Internet bill payment', amount: 1050, kind: 'expense', category: 'Utilities' },
  { id: 'txn-D405', date: '2026-01-21', description: 'Logo design project payment', amount: 11500, kind: 'income', category: 'Freelance' },

  // ── February 2026 ─────────────────────────────────────
  { id: 'txn-E501', date: '2026-02-13', description: 'Monthly salary - Axis Bank', amount: 71000, kind: 'income', category: 'Salary' },
  { id: 'txn-E502', date: '2026-02-04', description: 'Coffee shop meetup', amount: 480, kind: 'expense', category: 'Food & Dining' },
  { id: 'txn-E504', date: '2026-02-11', description: 'Vision test & consultation', amount: 2100, kind: 'expense', category: 'Healthcare' },
  { id: 'txn-E505', date: '2026-02-17', description: 'Electric bill payment', amount: 2000, kind: 'expense', category: 'Utilities' },

  // ── March 2026 ────────────────────────────────────────
  { id: 'txn-F601', date: '2026-03-14', description: 'Monthly salary - Axis Bank', amount: 74000, kind: 'income', category: 'Salary' },
  { id: 'txn-F602', date: '2026-03-03', description: 'Grocery essentials purchase', amount: 1500, kind: 'expense', category: 'Food & Dining' },
  { id: 'txn-F604', date: '2026-03-12', description: 'Backend freelance project', amount: 24000, kind: 'income', category: 'Freelance' },
  { id: 'txn-F606', date: '2026-03-28', description: 'Equity dividend credit', amount: 3200, kind: 'income', category: 'Investment Returns' },
];