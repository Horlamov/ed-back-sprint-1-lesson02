import { Request, Response } from "express";
import {blogsRepository} from "../../../repositories/blogs.repository";
import {HttpStatus} from "../../../core/types/http-status";

export const deleteBlogHandler = async (req: Request<{ id: string }>, res: Response) => {
    const isDeleted = await blogsRepository.delete(req.params.id)
    if (!isDeleted) {
        res.sendStatus(HttpStatus.NotFound_404);
        return;
    }
    res.sendStatus(HttpStatus.NoContent_204);
};