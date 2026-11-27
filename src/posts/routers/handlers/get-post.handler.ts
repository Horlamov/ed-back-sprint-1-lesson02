import { Request, Response } from "express";
import { postsRepository } from "../../../repositories/posts.repository";
import { HttpStatus } from "../../../core/types/http-status";

export const getPostHandler = async (req: Request <{id: string}>, res: Response) => {
    const foundPost = await postsRepository.findById(req.params.id)
    if (!foundPost)
    {
        res.status(HttpStatus.NotFound_404).send("Not Found");
        return;
    }
    res.status(HttpStatus.Ok_200).send(foundPost);
};