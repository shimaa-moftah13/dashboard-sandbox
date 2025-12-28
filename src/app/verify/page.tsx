"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { verifyTokenAPI, resendVerificationAPI } from "@/lib/api";
import styles from "./verify.module.css";

export default function VerifyPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token");

  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  // Verify token 
  const verifyToken = async () => {
    if (!token) {
      setError("Invalid verification link");
      return;
    }

    try {
      setVerifying(true);
      setError(null);

      await verifyTokenAPI(token);

      setSuccess(true);

      // Redirect to login 
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setVerifying(false);
    }
  };

  useEffect(() => {
    verifyToken();
  }, []);

  // Resend verification email
  const resendVerification = async () => {
    try {
      setResending(true);
      setError(null);
      setResendMessage(null);

      await resendVerificationAPI();

      setResendMessage(
        "Verification email has been sent. Please check your inbox."
      );
    } catch {
      setError("Failed to resend verification email");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Verify Account</h1>

      {verifying && (
        <p className={styles.message}>Verifying your account...</p>
      )}

      {success && (
        <p className={`${styles.message} ${styles.success}`}>
          Your account has been verified! Redirecting to login...
        </p>
      )}

      {resendMessage && (
        <p className={`${styles.message} ${styles.success}`}>
          {resendMessage}
        </p>
      )}

      {error && (
        <div>
          <p className={`${styles.message} ${styles.error}`}>{error}</p>

          <button
            className={styles.button}
            onClick={resendVerification}
            disabled={resending}
          >
            {resending ? "Sending..." : "Resend verification"}
          </button>
        </div>
      )}
    </div>
  );
}
