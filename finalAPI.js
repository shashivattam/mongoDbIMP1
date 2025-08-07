const express = require("express");
const dotEnv = require("dotenv");
const mongoose = require("mongoose");

const userModel = require("./UserModel");
const ProductModel = require("./ProductModel");
const {
  getAllFactories,
  getAFactory,
  createAFactory,
  updateFactory,
  deleteFactory,
} = require("./utility/crudFactory");
const app = express();
app.use(express.json());

dotEnv.config();

const { PORT, DB_USER, DB_PASSWORD } = process.env;

const dbURL = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@sprint.ywe4yx9.mongodb.net/?retryWrites=true&w=majority&appName=Sprint`;

mongoose
  .connect(dbURL)

  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.log("ERROR:", err);
  });

/*       handler functions/ Users controllers                 */

const getAllUsers = getAllFactories(userModel);

/**GET USER BY ID */
const getUserById = getAFactory(userModel);

/*         Post a new user */

const createUserHandler = createAFactory(userModel);

/**    Update the Value */
const UpdateById = updateFactory(userModel);

/**Delete User from DB */
const deleteUserById = deleteFactory(userModel);

/**  USER ROUTES    */
app.get("/allUsers", getAllUsers);
app.get("/user/:id", getUserById);
app.post("/user", createUserHandler);
app.put("/user/:id", UpdateById);
app.delete("/user/:id", deleteUserById);

/*       handler functions/ Productss controllers                  */
const getAllProducts = getAllFactories(ProductModel);
/**GET Product BY ID */
const getProductById = getAFactory(ProductModel);

/*         Post a new product */

const createProductHandler = createAFactory(ProductModel);

/**    Update the Value */
const productUpdateById = updateFactory(ProductModel);

/**Delete User from DB */
const deleteProductById = deleteFactory(ProductModel);
/**  USER ROUTES    */
app.get("/allProducts", getAllProducts);
app.get("/product/:id", getProductById);
app.post("/product", createProductHandler);
app.put("/product/:id", productUpdateById);
app.delete("/product/:id", deleteProductById);

app.listen(PORT, () => {
  console.log("App is running on port:", PORT);
});
