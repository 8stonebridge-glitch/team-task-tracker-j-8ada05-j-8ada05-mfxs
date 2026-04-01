import { mutation } from "../_generated/server";
import { v } from "convex/values";


export const create = mutation({
  args: {
    orgId: v.string(),
    createdBy: v.string(),
  },
  returns: v.id("view_tasks"),
  handler: async (ctx: any, args: any) => {
    const now = Date.now();
    return await ctx.db.insert("view_tasks", {
      orgId: args.orgId,
      createdBy: args.createdBy,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const updateStatus = mutation({
  args: {
    taskId: v.id("view_tasks"),
    orgId: v.string(),
    status: v.string(),
  },
  returns: v.null(),
  handler: async (ctx: any, args: any) => {
    const task = await ctx.db.get("view_tasks", args.taskId);
    if (!task || task.orgId !== args.orgId) {
      throw new Error("Unauthorized or task not found");
    }
    await ctx.db.patch("view_tasks", args.taskId, {
      status: args.status,
      updatedAt: Date.now(),
    });
  },
});
