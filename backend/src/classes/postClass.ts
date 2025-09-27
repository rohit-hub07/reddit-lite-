import Post from "../models/post.model";

class postService {
  static async createPost(title: string, content: string, userId: string) {
    if (!title || !content || !userId) {
      throw new Error("All fields are required!");
    }
    const newPost = await Post.create({
      title,
      content,
      userId,
    });

    if (!newPost) {
      throw new Error("Error while creating post!");
    }
    return newPost;
  }

  static async updatePost(postId: string, title: string, content: string) {
    if (!title || !content) {
      throw new Error("All fields are required!");
    }
    const post = await Post.findById(postId);
    if (!post) {
      throw new Error("Post not found!");
    }
    post.title = title;
    post.content = content;
    await post.save();
    return post;
  }

  static async deletePost(id: string) {
    if (!id) {
      throw new Error("Post doesn't exist!");
    }
    await Post.findByIdAndDelete({ _id: id });
  }
  static async getAllPost(){
    const allPosts = await Post.find();
    return allPosts;
  }

  static async getPostById(id: string){
    if(!id){
      throw new Error("Id is not defined!");
    }
    const post = await Post.findById(id);
    if(!post){
      throw new Error("Post doesn't exist!");
    }
    return post;
  }
}

export default postService;
