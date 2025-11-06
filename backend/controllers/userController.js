const { PrismaClient } = require('@prisma/client');
const { celebrate, Joi } = require('celebrate');

const prisma = new PrismaClient();

/**
 * Get user dashboard data.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
const getDashboard = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await prisma.user.findUnique({
      where: { id: parseInt(userId, 10) },
      include: {
        posts: true,
        comments: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getDashboard: celebrate({
    params: Joi.object().keys({
      userId: Joi.number().integer().required(),
    }),
  })(getDashboard),
};