import { Request, Response } from "express";
import {blogsRepository} from "../../../repositories/blogs.repository";
import {HttpStatus} from "../../../core/types/http-status";

export const getBlogHandler = async (req: Request <{id: string}>, res: Response)=>{
    const foundBlog = await blogsRepository.findById(req.params.id );
    if (!foundBlog) {
        res.sendStatus(HttpStatus.NotFound_404);
        return;
    }
    res.status(HttpStatus.Ok_200).json(foundBlog);
};