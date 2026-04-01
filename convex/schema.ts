import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  view_tasks: defineTable({
    taskId: v.id("tasks"),
    assignedTo: v.string(),
    status: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  manage_own_tasks: defineTable({
    taskId: v.id("tasks"),
    status: v.string(),
    comments: v.optional(v.string()),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  assign_tasks: defineTable({
    taskId: v.id("tasks"),
    assignedTo: v.string(),
    deadline: v.number(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  audit_logs: defineTable({
    action: v.string(),
    userId: v.string(),
    orgId: v.string(),
    resourceType: v.string(),
    resourceId: v.string(),
    details: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_org", ["orgId"]),
});
