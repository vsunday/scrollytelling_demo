/**
 * Environment Variable Manager
 *
 * Centralized module for accessing environment variables.
 * All modules MUST use this module instead of directly accessing process.env.
 *
 * Following CLAUDE.md principle:
 * - Validates required environment variables at runtime
 * - Throws error if required variables are missing
 * - Provides type-safe access to environment variables
 */

interface EnvironmentVariables {
  // Node environment
  NODE_ENV: "development" | "production" | "test";

  // Next.js specific
  NEXT_PUBLIC_API_URL?: string;

  // Add your environment variables here
  // Example:
  // DATABASE_URL: string;
  // API_KEY: string;
}

class EnvironmentManager {
  private static instance: EnvironmentManager;
  private env: EnvironmentVariables;

  private constructor() {
    this.env = this.loadEnvironment();
    this.validate();
  }

  /**
   * Get singleton instance
   */
  public static getInstance(): EnvironmentManager {
    if (!EnvironmentManager.instance) {
      EnvironmentManager.instance = new EnvironmentManager();
    }
    return EnvironmentManager.instance;
  }

  /**
   * Load environment variables
   */
  private loadEnvironment(): EnvironmentVariables {
    return {
      NODE_ENV: (process.env.NODE_ENV as EnvironmentVariables["NODE_ENV"]) || "development",
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,

      // Add your environment variables here
      // Example:
      // DATABASE_URL: process.env.DATABASE_URL,
      // API_KEY: process.env.API_KEY,
    };
  }

  /**
   * Validate required environment variables
   * Throws error if any required variable is missing
   */
  private validate(): void {
    const errors: string[] = [];

    // Add validation for required variables
    // Example:
    // if (!this.env.DATABASE_URL) {
    //   errors.push("DATABASE_URL is required");
    // }

    if (errors.length > 0) {
      throw new Error(
        `Missing required environment variables:\n${errors.join("\n")}`
      );
    }
  }

  /**
   * Get environment variable value
   */
  public get<K extends keyof EnvironmentVariables>(
    key: K
  ): EnvironmentVariables[K] {
    return this.env[key];
  }

  /**
   * Check if running in development mode
   */
  public isDevelopment(): boolean {
    return this.env.NODE_ENV === "development";
  }

  /**
   * Check if running in production mode
   */
  public isProduction(): boolean {
    return this.env.NODE_ENV === "production";
  }

  /**
   * Check if running in test mode
   */
  public isTest(): boolean {
    return this.env.NODE_ENV === "test";
  }

  /**
   * Get all environment variables (for debugging only)
   * WARNING: Do not use in production code
   */
  public getAll(): Readonly<EnvironmentVariables> {
    if (this.isProduction()) {
      console.warn("getAll() should not be used in production");
    }
    return Object.freeze({ ...this.env });
  }
}

// Export singleton instance
export const env = EnvironmentManager.getInstance();

// Export type for use in other modules
export type { EnvironmentVariables };
