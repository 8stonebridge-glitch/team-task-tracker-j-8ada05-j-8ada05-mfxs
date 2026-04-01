import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const addMember = mutation({
  args: {
    orgId: v.string(),
    userId: v.string(),
    email: v.string(),
    role: v.string(),
  },
  returns: v.id("manage_own_tasks"),
  handler: async (ctx: any, args: any) => {
    return await ctx.db.insert("manage_own_tasks", {
      orgId: args.orgId,
      userId: args.userId,
      email: args.email,
      role: args.role,
      joinedAt: Date.now(),
    });
  },
});

export const updateRole = mutation({
  args: {
    id: v.id("manage_own_tasks"),
    orgId: v.string(),
    role: v.string(),
  },
  returns: v.null(),
  handler: async (ctx: any, args: any) => {
    const item = await ctx.db.get(args.id);
    if (!item || item.orgId !== args.orgId) {
      throw new Error("Not found or unauthorized");
    }
    await ctx.db.patch(args.id, { role: args.role });
    return null;
  },
});

export const removeMember = mutation({
  args: {
    id: v.id("manage_own_tasks"),
    orgId: v.string(),
  },
  returns: v.null(),
  handler: async (ctx: any, args: any) => {
    const item = await ctx.db.get(args.id);
    if (!item || item.orgId !== args.orgId) {
      throw new Error("Not found or unauthorized");
    }
    await ctx.db.delete(args.id);
    return null;
  },
});
