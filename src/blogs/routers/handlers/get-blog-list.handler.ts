import { Request, Response } from "express";
import {blogsRepository} from "../../../repositories/blogs.repository";
import {HttpStatus} from "../../../core/types/http-status";

export const getBlogListHandler = async (_req: Request, res: Response) => {
    const blogs = await blogsRepository.findAll();
    res.status(HttpStatus.Ok_200).send(blogs);
};