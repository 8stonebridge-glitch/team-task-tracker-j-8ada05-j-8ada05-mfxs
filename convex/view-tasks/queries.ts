import { query } from "../_generated/server";
import { v } from "convex/values";


export const list = query({
  args: {
    orgId: v.string(),
  },
  returns: v.array(v.object({ _id: v.id("view_tasks"), _creationTime: v.number(), orgId: v.string() })),
  handler: async (ctx: any, args: any) => {
    return await ctx.db
      .query("view_tasks")
      .withIndex("by_org", (q: any) => q.eq("orgId", args.orgId))
      .collect();
  },
});

export const get = query({
  args: {
    id: v.id("view_tasks"),
    orgId: v.string(),
  },
  returns: v.union(v.object({ _id: v.id("view_tasks"), _creationTime: v.number(), orgId: v.string() }), v.null()),
  handler: async (ctx: any, args: any) => {
    const item = await ctx.db.get(args.id);
    if (!item || item.orgId !== args.orgId) return null;
    return item;
  },
});
