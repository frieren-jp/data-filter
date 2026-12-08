const db = require('./database');
const { User, Post, Author, Book, Student, Course, Order, Item } = require('./models');
const queries = require('./queries');

async function run() {
  await db.sync();
  const [anna, boris] = await User.bulkCreate([
    { name: 'Анна' }, { name: 'Борис', isActive: false }, { name: 'Вера' }
  ]);
  await Post.bulkCreate([
    { authorId: anna.id, title: 'Архив', publishedAt: '2022-12-01', status: 'published' },
    { authorId: anna.id, title: 'Весна', publishedAt: '2024-03-01', status: 'published' },
    { authorId: anna.id, title: 'Планы', publishedAt: '2024-04-01', status: 'draft' },
    { authorId: boris.id, title: 'Новости', publishedAt: '2024-05-01', status: 'published' }
  ]);
  const [ivan, olga] = await Author.bulkCreate([
    { firstName: 'Иван', lastName: 'Орлов' }, { firstName: 'Ольга', lastName: 'Белова' },
    { firstName: 'Лев', lastName: 'Котов' }
  ]);
  await Book.bulkCreate([{ title: 'Море', authorId: ivan.id }, { title: 'Лес', authorId: olga.id }]);
  const [vera, lev] = await Student.bulkCreate([{ name: 'Вера' }, { name: 'Лев' }]);
  const courses = await Course.bulkCreate([
    { title: 'Физика', credits: 5 }, { title: 'Алгебра', credits: 4 }, { title: 'История', credits: 3 }
  ]);
  await vera.addCourses(courses);
  await lev.addCourse(courses[2]);
  const [first, second] = await Order.bulkCreate([{ number: 'A1' }, { number: 'A2' }]);
  await Item.bulkCreate([
    { orderId: first.id, productName: 'Блокнот', quantity: 3, price: 90 },
    { orderId: first.id, productName: 'Альбом', quantity: 4, price: 150 },
    { orderId: second.id, productName: 'Ручка', quantity: 2, price: 30 }
  ]);
  for (const [name, query] of Object.entries(queries)) {
    console.log(name, JSON.stringify(await query(), null, 2));
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => db.close());
