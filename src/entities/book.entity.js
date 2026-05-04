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
    },
    isbn: {
      type: String,
      length: 20,
      unique: true,
      nullable: false,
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
    authors: {
      type: "many-to-many",
      target: "Author",
      cascade: ["insert"],
      joinTable: {
        name: "bookAuthors",

        joinColumn: {
          name: "bookId",
          referencedColumnName: "id",
        },

        inverseJoinColumn: {
          name: "authorId",
          referencedColumnName: "id",
        },
      },
    },
    borrows: {
      type: "one-to-many",
      target: "Borrow",
      inverseSide: "book",
    },
    bookCopies: {
      type: "one-to-many",
      target: "BookCopy",
      inverseSide: "book",
    },
  },
});
