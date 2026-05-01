const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "TeamUser",
  tableName: "team_users",

  columns: {
    user_id: {
      type: Number,
      primary: true,
    },
    team_id: {
      type: Number,
      primary: true,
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

    team: {
      type: "many-to-one",
      target: "Team",
      joinColumn: { name: "team_id" },
      nullable: false,
      onDelete: "CASCADE",
    },
  },
});
