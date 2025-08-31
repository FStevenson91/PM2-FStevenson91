const app = require("express");
const movieController = require("../controllers/index.js");

const router = app.Router();

router.get("/movies", movieController.getHandler);
router.post("/movies", movieController.postHandler);
router.put("/movies", movieController.putHandler);


module.exports = router;