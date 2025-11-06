const express = require ('express');
const router = express.Router();

const {User} = require ("../models");

router.post("/new", async (req, res) => {
    try {
        const user = req.body;
        await User.create(user);
        res.status(200).send({
            message: "Successfully created",
        });
    } catch (error) {
        res.status(500).send ({
            message: "An error occured during adding new category",
            error,
        });
    }
});
router.get("/", async (req, res) => {
    try {
    const listOfUser =  await User.findAll();
    res.status(200).json(listOfUser);
   } catch (error) {
    res.status(500).send({
        message: "An error occured while retrieving category data.",
        error,
    });
   }
});
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { name, email, password} = req.body;
        const updateUser = await User.upadte(
            {
              name: name,
              email: email,
              password: password,
            },
            { where: { id:id }}
        );
        res.status(200).send({
            message:  "Successfully updated",
            data: updateUser,
        });
         } catch (error) {
            res.status(500).send({
                message: "An error occured when updating user record.",
                error,
            });
         }
});
module.exports = router;