import Reply from "../models/reply.model";

class replyService {
  static async createReply(content: string, userId: string, postId: string) {
    const reply = await Reply.create({ content, userId, postId });
    return reply;
  }
}


export default replyService