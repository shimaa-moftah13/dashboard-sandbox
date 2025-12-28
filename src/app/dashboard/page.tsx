


"use client";

import { useEffect, useState } from "react";
import { fetchAnalytics } from "@/lib/api";
import { AnalyticsResponse, AnalyticsFilters, Student } from "@/lib/types";
import styles from "./dashboard.module.css"
export default function DashboardPage() {
  const [filters, setFilters] = useState<AnalyticsFilters>({
    time: "today",
    category: "passed",
  });

  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadAnalytics = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetchAnalytics(filters);

        if (isMounted) setData(res);
      } catch (err) {
        if (isMounted) {
          const message = err instanceof Error ? err.message : "Something went wrong";
          setError(message);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadAnalytics();

    return () => {
      isMounted = false;
    };
  }, [filters]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dashboard</h1>

      {/* Filters */}
      <div className={styles.filters}>
        <select
          className={styles.select}
          value={filters.time}
          onChange={(e) => setFilters({ ...filters, time: e.target.value })}
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>

        <select
          className={styles.select}
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="passed">Passed</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {/* States */}
      {loading && <p className={styles.stateMessage}>Loading...</p>}
      {error && <p className={`${styles.stateMessage} ${styles.error}`}>{error}</p>}
      {!loading && !error && (!data || data.total === 0) && (
        <p className={styles.stateMessage}>No data available</p>
      )}

      {/* KPI */}
      {data && data.total !== undefined && (
        <h2 className={styles.kpi}>Total Students: {data.total}</h2>
      )}

      {/* List of Students */}
      {data && data.items && data.items.length > 0 && (
        <ul className={styles.studentList}>
          {data.items.map((student) => (
            <li 
            key={student.id} className={styles.studentItem}>
              <span>{student.name}</span>
              <span>{student.status}</span>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.links}>
  <h2>Quick Links</h2>
  <ul>
    <li>
      <a href="/forgot-password">Forgot Password</a>
    </li>
    <li>
      <a href="/reset-password?token=reset123">Reset Password (token)</a>
    </li>
    <li>
      <a href="/verify?token=12345">Verify Account</a>
    </li>
  </ul>
</div>

    </div>
  );
}
