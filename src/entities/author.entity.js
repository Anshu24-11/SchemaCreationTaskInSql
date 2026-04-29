const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Author",
  tableName: "authors",

  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },
    name: {
      type: String,
      nullable: false,
      unique: true,
    },
  },

  relations: {
    books: {
      type: "many-to-many",
      target: "Book",
      inverseSide: "authors",
    },
  },
});