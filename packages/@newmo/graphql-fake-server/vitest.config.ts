import { defineConfig } from "vitest/config";
import GithubActionsReporter from "vitest-github-actions-reporter";

// eslint-disable-next-line import/no-default-export
export default defineConfig({
    // graphql 17 exports a "development" build. Vite resolves it for inlined source files,
    // while externalized dependencies (e.g. @graphql-tools/schema) load the default build through Node.
    // Two graphql instances break instanceof checks, so resolve the same build as Node does.
    ssr: {
        resolve: {
            conditions: ["module", "node"],
        },
    },
    test: {
        // Use bracket notation for environment variable access
        reporters: process.env["GITHUB_ACTIONS"]
            ? ["default", new GithubActionsReporter()]
            : "default",
    },
});
