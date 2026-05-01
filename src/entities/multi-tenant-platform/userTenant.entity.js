const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UserTenant",
  tableName: "user_tenants",

  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },

    created_at: {
      type: "timestamp",
      createDate: true,
    },

    updated_at: {
      type: "timestamp",
      updateDate: true,
    },
  },

  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id" },
      nullable: false,
      onDelete: "CASCADE",
    },

    tenant: {
      type: "many-to-one",
      target: "Tenant",
      joinColumn: { name: "tenant_id" },
      nullable: false,
      onDelete: "CASCADE",
    },

    role: {
      type: "many-to-one",
      target: "Role",
      joinColumn: { name: "role_id" },
      nullable: false,
      onDelete: "CASCADE",
    },

    team: {
      type: "many-to-one",
      target: "Team",
      joinColumn: { name: "team_id" },
      nullable: true, // optional field
      onDelete: "SET NULL",
    },
  },

  indices: [
    {
      name: "unique_user_tenant",
      columns: ["user", "tenant"],
      unique: true,
    },
    {
      name: "idx_team_tenant",
      columns: ["team", "tenant"],
    },
  ],
});
