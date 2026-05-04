const AppDataSource = require("./src/data-source");

AppDataSource.initialize()
  .then(async () => {
    console.log("DB Connected");
  })
  .catch(console.error);
