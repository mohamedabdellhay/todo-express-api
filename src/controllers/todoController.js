import todoSchema from "../models/todoSchema.js";

const findTopicById = async (id) => await todoSchema.findById(id);

class todoController {
  async getAll(req, res) {
    const userRole = req.user.role;
    console.log(userRole);
    try {
      if (userRole != "admin") {
        const data = await todoSchema.find({ userId: req.user.id });
        return res.status(200).json({
          status: "success",
          data: data,
        });
      }

      const data = await todoSchema.find();

      res.json({
        message: "sud",
        data: data,
      });
    } catch (error) {
      res.json({ status: 500, message: "internal server error" });
    }
  }

  async getTopic(req, res) {
    const topicId = req.params.id;
    const userId = req.user.id;

    const topic = await todoSchema.find({ _id: topicId, userId });
    if (!topic.length) {
      return res.status(404).json({
        status: 404,
        message: "Topic Not Found",
      });
    }
    res.json({ status: "success", topic });
  }

  async createTopic(req, res) {
    /**
     * "challenge": "string",
     *
     */
    const newTopic = await todoSchema.create({
      ...req.body,
      userId: req.user.id,
    });
    res.status(201).json({
      status: "success",
      message: "topic created successfully",
      data: newTopic,
    });
  }

  async updateTopic(req, res) {
    const topicId = req.params.id;

    try {
      const topic = await todoSchema.findById(topicId);
      if (!topic)
        return res.status(404).json({
          status: "failed",
          message: "topic is not defined",
        });

      const updatedTopic = await todoSchema.findByIdAndUpdate(
        topicId,
        req.body,
        { new: true }
      );
      res.json({
        status: "success",
        topic: updatedTopic,
      });
    } catch (error) {
      res.status(500).json({
        status: 500,
        message: "internal server error",
        error: error.message,
      });
    }
  }

  async deleteTopic(req, res) {
    const topicId = req.params.id;
    const topic = await findTopicById(topicId);
    console.log(topic);
    if (!topic) {
      return res.status(404).json({
        status: "failed",
        message: "topic to delete not found",
      });
    }
    const deletedTopic = await todoSchema.deleteOne({ _id: topicId });

    res.json({
      status: "success",
      message: "topic deleted successful",
      topic: topic,
    });
  }
}

export default new todoController();
