import {db} from "../db/in-memory.db";
import {Post} from "../posts/types/post";
import {randomUUID} from "crypto";
import { blogsRepository } from "./blogs.repository";
import { PostInputModel } from "../posts/types/post";

export const postsRepository = {
    async findAll(): Promise<Post[]> {
        return db.posts;
    },

    async findById(id: string): Promise<Post| null> {
        return db.posts.find((p) => p.id === id) ?? null;
    },

    async create(newPost: PostInputModel): Promise<Post | null> {
        const foundBlog = await blogsRepository.findById(newPost.blogId);
        if (!foundBlog) return null; // Если блога нет, возвращаем null

        const createdPost: Post = {
            id: randomUUID(),
            ...newPost,
            blogName: foundBlog.name,
            createdAt: new Date().toISOString()
        };
        db.posts.push(createdPost);
        return createdPost;
    },


    async update(id: string, postData: PostInputModel): Promise<boolean> {
        const foundPost = db.posts.find(p => p.id === id);
        if (!foundPost) return false;

        const foundBlog = await blogsRepository.findById(postData.blogId);
        if (!foundBlog) return false;

        foundPost.title = postData.title;
        foundPost.shortDescription = postData.shortDescription;
        foundPost.content = postData.content;
        foundPost.blogId = postData.blogId;
        foundPost.blogName = foundBlog.name; // Обновляем имя блога
        return true;
    },

    async delete(id: string): Promise<boolean> {
        const index = db.posts.findIndex((p) => p.id === id);
        if (index === -1) return false;

        db.posts.splice(index, 1);
        return true;
    }
};