import { Router } from "express";
import { searchFileById } from "../queries.js";

const fileDetailRouter = Router();

fileDetailRouter.get("/:id", async (req, res) => {
    const file = await searchFileById(Number(req.params.id))
    res.render("fileDetail", {
        file: file,
    })
})


export default fileDetailRouter;