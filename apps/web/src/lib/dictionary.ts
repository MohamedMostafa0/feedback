import type ar from "../dictionaries/ar.json";

export type Dictionary = typeof ar;

export type DashboardPageKey = keyof Dictionary["pages"];
