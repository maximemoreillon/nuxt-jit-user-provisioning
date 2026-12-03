declare module "#auth-utils" {
  interface User {
    id: number;
    sub: string;
    name?: string | null;
    email?: string | null;
  }

  interface UserSession {
    // Add your own fields
  }

  interface SecureSessionData {
    // Add your own fields
  }
}

export {};
