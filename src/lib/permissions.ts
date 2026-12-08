// Who can see what in the back office. CONFIRM: enforced by the backend once it exists; the
// screens use the same rules so nothing appears that a role can't open.

export type Role = "admin" | "partner";

export const PERMISSIONS = {
  "overview:view": ["admin"],
  "orders:view": ["admin"],
  "orders:update": ["admin"],
  "products:manage": ["admin"],
  "collections:manage": ["admin"],
  "blog:manage": ["admin"],
  "partners:manage": ["admin"],
  "settings:store": ["admin"],
  "deliveries:view-own": ["partner"],
  "deliveries:update-own": ["partner"],
  "settings:partner": ["partner"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof PERMISSIONS;

export const can = (role: Role | undefined, permission: Permission) =>
  !!role && (PERMISSIONS[permission] as readonly Role[]).includes(role);

/** Where each role lands after signing in */
export const HOME_FOR: Record<Role, string> = { admin: "/admin", partner: "/admin/deliveries" };
