// Re-export the base fixture from the standard Playwright package
import { test as base, expect } from "@playwright/test";

// Override or extend test/expect here if needed
export { base as test, expect };