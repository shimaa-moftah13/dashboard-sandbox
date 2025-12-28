import { AnalyticsFilters, AnalyticsResponse, Student } from "./types";

const students: Student[] = [
  { id: "1", name: "Ali", status: "passed" },
  { id: "2", name: "Sara", status: "failed" },
  { id: "3", name: "Mona", status: "passed" },
  { id: "4", name: "Omar", status: "failed" },
  { id: "5", name: "Laila", status: "passed" },
];

export async function fetchAnalytics(filters: AnalyticsFilters): Promise<AnalyticsResponse> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  // time=month
  if (filters.time === "month") throw new Error("Failed to fetch analytics");

  let filtered = students;
  if (filters.category === "passed") filtered = students.filter(s => s.status === "passed");
  if (filters.category === "failed") filtered = students.filter(s => s.status === "failed");

  const total = filtered.length;

  return { total, items: filtered };
}

// verification
const validTokens = ["12345", "abcdef", "testtoken"];

export async function verifyTokenAPI(token: string): Promise<{ message: string }> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (!token) throw new Error("Token is required");

  if (validTokens.includes(token)) {
    return { message: "Verification successful" };
  } else {
    throw new Error("Invalid or expired token");
  }
}
export async function resendVerificationAPI() {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    message: "Verification email has been resent"
  };
}


// Forgot Password 
export async function requestPasswordReset(email: string): Promise<{ message: string }> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (!email.includes("@")) {
    throw new Error("Invalid email address");
  }

  return { message: "Please check your email to reset your password." };
}

// Reset Password Confirm Mock 
export async function resetPasswordConfirm(token: string, password: string): Promise<{ message: string }> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const validTokens = ["reset123", "abcdef", "token456"];

  if (!token || !validTokens.includes(token)) {
    throw new Error("Invalid or expired token");
  }

  if (!password || password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  }

  return { message: "Password reset successful" };
}
