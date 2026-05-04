const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Book",
  tableName: "books",

  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },
    title: {
      type: String,
      nullable: false,
      unique: true,
    },
  },

  relations: {
    authors: {
      type: "many-to-many",
      target: "Author",

      joinTable: {
        name: "book_authors",

        joinColumn: {
          name: "book_id",
          referencedColumnName: "id",
        },

        inverseJoinColumn: {
          name: "author_id",
          referencedColumnName: "id",
        },
      },
    },
  },
});
