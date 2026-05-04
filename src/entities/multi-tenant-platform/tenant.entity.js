const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Tenant",
  tableName: "tenants",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
  },
  relations: {
    userTenants: {
      type: "one-to-many",
      target: "UserTenant",
      inverseSide: "tenant",
    },
    roles: {
      type: "one-to-many",
      target: "Role",
      inverseSide: "tenant",
    },
    teams: {
      type: "one-to-many",
      target: "Team",
      inverseSide: "tenant",
    },
    auditLogs: {
      type: "one-to-many",
      target: "AuditLog",
      inverseSide: "tenant",
    },
  },
});
