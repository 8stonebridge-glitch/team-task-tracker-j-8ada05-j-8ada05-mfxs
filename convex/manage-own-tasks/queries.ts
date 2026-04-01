import { query } from "../_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { orgId: v.string() },
  returns: v.array(v.object({
    _id: v.id("manage_own_tasks"),
    _creationTime: v.number(),
    orgId: v.string(),
    userId: v.string(),
    role: v.string(),
    email: v.string(),
    joinedAt: v.number(),
  })),
  handler: async (ctx: any, args: any) => {
    return await ctx.db
      .query("manage_own_tasks")
      .withIndex("by_org", (q: any) => q.eq("orgId", args.orgId))
      .collect();
  },
});

export const get = query({
  args: { id: v.id("manage_own_tasks"), orgId: v.string() },
  returns: v.union(v.object({
    _id: v.id("manage_own_tasks"),
    _creationTime: v.number(),
    orgId: v.string(),
    userId: v.string(),
    role: v.string(),
    email: v.string(),
    joinedAt: v.number(),
  }), v.null()),
  handler: async (ctx: any, args: any) => {
    const item = await ctx.db.get(args.id);
    if (!item || item.orgId !== args.orgId) return null;
    return item;
  },
});
