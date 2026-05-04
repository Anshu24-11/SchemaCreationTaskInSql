const { EntitySchema, JoinColumn } = require("typeorm");

module.exports = new EntitySchema({
  name: "Team",
  tableName: "teams",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
  },
  relations: {
    tenant: {
      type: "many-to-one",
      target: "Tenant",
      joinColumn: { name: "tenantId" },
      nullable: false,
    },
    userTenant: {
      type: "one-to-many",
      target: "UserTenant",
      inverseSide: "team",
    },
    teamUser: {
      type: "one-to-many",
      target: "TeamUser",
      inverseSide: "team",
    },
  },
  uniques: [
    {
      columns: ["tenant", "name"],
    },
  ],
});
