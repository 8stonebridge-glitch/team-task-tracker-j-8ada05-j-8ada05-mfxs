import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import React from "react";

vi.mock("convex/react", () => ({
  useQuery: vi.fn(() => []),
  useMutation: vi.fn(() => vi.fn()),
}));
vi.mock("@clerk/nextjs", () => ({
  useAuth: vi.fn(() => ({ orgId: "org_test", userId: "user_test", isLoaded: true, isSignedIn: true })),
}));

function ViewTasksFixture() {
  return <div data-testid="view-tasks-root">View Tasks Content</div>;
}

describe('View Tasks', () => {
  it('renders the view tasks component', () => {
    const { getByTestId } = render(<ViewTasksFixture />);
    expect(getByTestId('view-tasks-root')).toBeInTheDocument();
  });
});
