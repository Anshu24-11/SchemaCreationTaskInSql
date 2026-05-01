const { EntitySchema } = require("typeorm");
const { actionEnum } = require("../../constant");
module.exports = new EntitySchema({
  name: "AuditLog",
  tableName: "audit_logs",

  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },

    action: {
      type: "enum",
      enum: Object.values(actionEnum),
      nullable: false,
    },

    entity: {
      type: String,
      nullable: false,
    },

    record_id: {
      type: Number,
      nullable: false,
    },

    before: {
      type: "json",
      nullable: true,
    },

    after: {
      type: "json",
      nullable: true,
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
    tenant: {
      type: "many-to-one",
      target: "Tenant",
      joinColumn: { name: "tenant_id" },
      nullable: false,
      onDelete: "CASCADE",
    },

    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id" },
      nullable: true,
      onDelete: "SET NULL",
    },
  },

  indices: [
    {
      name: "idx_tenant",
      columns: ["tenant"],
    },
    {
      name: "idx_user",
      columns: ["user"],
    },
    {
      name: "idx_entity_record",
      columns: ["entity", "record_id"],
    },
  ],
});
