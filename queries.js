const { Op } = require('sequelize');
const { User, Post, Author, Book, Student, Course, Enrollment, Order, Item } = require('./models');

// where выбирает свежие посты, required исключает пользователей без них, order задаёт имя и дату.
async function getUsersWithRecentPosts() {
  return User.findAll({
    include: [{
      model: Post,
      as: 'posts',
      where: { publishedAt: { [Op.gt]: '2023-01-01' } },
      required: true,
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Post, as: 'posts' }, 'publishedAt', 'DESC']
    ],
  });
}

// Без where и с required: false сохраняются все авторы, order сортирует по фамилии.
async function getAllAuthorsIncludingEmpty() {
  return Author.findAll({
    include: [{
      model: Book,
      as: 'books',
      required: false,
    }],
    order: [['lastName', 'ASC']],
  });
}

// where отбирает курсы, required требует совпадения, order сортирует по имени и названию.
async function getStudentsInAdvancedCourses() {
  return Student.findAll({
    include: [{
      model: Course,
      as: 'courses',
      where: { credits: { [Op.gt]: 3 } },
      required: true,
      through: { attributes: [] }
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Course, as: 'courses' }, 'title', 'ASC']
    ],
  });
}

// where проверяет количество, required отбирает заказы, order сортирует по дате и цене.
async function getOrdersWithBulkItems() {
  return Order.findAll({
    include: [{
      model: Item,
      as: 'items',
      where: { quantity: { [Op.gt]: 2 } },
      required: true,
    }],
    order: [
      ['createdAt', 'DESC'],
      [{ model: Item, as: 'items' }, 'price', 'DESC']
    ],
  });
}

// Два where проверяют активность и статус, required требует публикации, order задаёт имя и дату.
async function getActiveUsersWithPublishedPosts() {
  return User.findAll({
    where: { isActive: true },
    include: [{
      model: Post,
      as: 'posts',
      where: { status: 'published' },
      required: true,
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Post, as: 'posts' }, 'createdAt', 'DESC']
    ],
  });
}
module.exports = { getUsersWithRecentPosts, getAllAuthorsIncludingEmpty, getStudentsInAdvancedCourses, getOrdersWithBulkItems, getActiveUsersWithPublishedPosts };
