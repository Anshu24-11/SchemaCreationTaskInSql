const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UserTenant",
  tableName: "userTenants",

  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },

    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },

  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "userId" },
      nullable: false,
      onDelete: "CASCADE",
    },

    tenant: {
      type: "many-to-one",
      target: "Tenant",
      joinColumn: { name: "tenantId" },
      nullable: false,
      onDelete: "CASCADE",
    },

    role: {
      type: "many-to-one",
      target: "Role",
      joinColumn: { name: "roleId" },
      nullable: false,
      onDelete: "CASCADE",
    },

    team: {
      type: "many-to-one",
      target: "Team",
      joinColumn: { name: "teamId" },
      nullable: true,
      onDelete: "SET NULL",
    },
  },

  indices: [
    {
      name: "uniqueUserTenant",
      columns: ["user", "tenant"],
      unique: true,
    },
    {
      name: "idxTeamTenant",
      columns: ["team", "tenant"],
    },
    {
      name: "idxRole",
      columns: ["role"],
    },
  ],
});
