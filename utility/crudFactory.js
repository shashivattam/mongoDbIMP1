//Create Factory Functions,  call back the controller by using this

const getAllFactories = (ElementModel) => {
  return async (req, res) => {
    try {
      const Product = await ElementModel.find();
      res.status(200).json({
        status: "Success",
        message: Product,
      });
    } catch (err) {
      res.status(500).json({
        status: "Failure",
        message: `ERROR: ${err}`,
      });
    }
  };
};

const getAFactory = (ElementModel) => {
  return async (req, res) => {
    try {
      const userId = req.params.id;
      const user = await ElementModel.findById(userId);
      if (!user) {
        console.log("No User Found");
      }
      res.status(200).json({
        status: "success",
        message: "Successfully User gets",
        user,
      });
    } catch (error) {
      res.status(500).json({
        status: "Failure",
        message: `ERROR: ${error}`,
      });
    }
  };
};

const createAFactory = (ElementModel) => {
  return async (req, res) => {
    try {
      const userDetails = req.body;
      const user = await ElementModel.create(userDetails);
      if (Object.keys(user).length == 0) {
        res.status(404).json({ message: "not found" });
      }
      res.status(200).json({
        status: "Success",
        message: "created",
        user,
      });
    } catch (error) {
      res.status(500).json({ message: `ERROR: ${error}` });
    }
  };
};

const updateFactory = (ElementModel) => {
  return async (req, res) => {
    try {
      const userId = req.params.id;
      const { name, email, password, conformPassword } = req.body;
      const user = await ElementModel.findByIdAndUpdate(userId, {
        name,
        email,
        password,
        conformPassword,
      });
      if (!user) {
        res.status(404).json({ message: "Not Found" });
      }
      res.status(200).json({
        status: "Success",
        message: "updated Successfully",
        user,
      });
    } catch (err) {
      res.status(500).json({ message: `ERROR: ${err}` });
    }
  };
};

const deleteFactory = (ElementModel) => {
  return async (req, res) => {
    try {
      const userId = req.params.id;
      const user = await userModel.findByIdAndDelete(userId);
      if (!user) {
        res.status(404).json({ message: "User not found" });
      }
      res.status(200).json({
        status: 200,
        message: "User delted Successfully",
        user,
      });
    } catch (err) {
      res.status(500).json({ message: `ERROR:${err}` });
    }
  };
};
module.exports = {getAllFactories, getAFactory, createAFactory, updateFactory, deleteFactory}