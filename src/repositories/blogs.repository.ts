import { Blog } from '../blogs/types/blog';
import { db } from '../db/in-memory.db'
import {randomUUID} from "crypto";
import { BlogInputModel } from "../blogs/types/blog";

export const blogsRepository = {

    async findAll(): Promise<Blog[]> {
        return db.blogs;
    },

    async findById(id: string): Promise<Blog | null> {
        return db.blogs.find((b) => b.id === id) ?? null;
    },

    async create(newBlog: BlogInputModel): Promise<Blog> {
        const createdBlog: Blog = {
            id: randomUUID(),
            ...newBlog,
            createdAt: new Date().toISOString(),
            isMembership: false,
        };
        db.blogs.push(createdBlog);
        return createdBlog;
    },

    async update(id: string, blogData: BlogInputModel): Promise<boolean> {
        const foundBlog = db.blogs.find(b => b.id === id);
        if (!foundBlog) return false;

        foundBlog.name = blogData.name;
        foundBlog.description = blogData.description;
        foundBlog.websiteUrl = blogData.websiteUrl;
        return true;
    },

    async delete(id: string): Promise<boolean> {
        const index = db.blogs.findIndex(b => b.id === id);
        if(index === -1) return false;
        db.blogs.splice(index, 1);
        return true;
    }

};

