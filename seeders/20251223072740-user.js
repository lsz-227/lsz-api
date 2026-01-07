'use strict';
const bcrypt = require('bcryptjs');
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
      await queryInterface.bulkInsert('Users', [
          {
              userName:'admin',
              password: bcrypt.hashSync('123123', 10),
              userGroup:0,
              phone:"13075857208",
              role:100,
              createdAt: new Date(),
              updatedAt: new Date()
          },
          {
              userName:'用户1',
              password: bcrypt.hashSync('123123', 10),
              userGroup:0,
              phone:"13175857208",
              role:0,
              createdAt: new Date(),
              updatedAt: new Date()
          },
          {
              userName:'用户2',
              password: bcrypt.hashSync('123123', 10),
              userGroup:0,
              phone:"13275857208",
              role:10,
              createdAt: new Date(),
              updatedAt: new Date()
          },
          {
              userName:'用户3',
              password: bcrypt.hashSync('123123', 10),
              userGroup:0,
              phone:"13022223333",
              role:10,
              createdAt: new Date(),
              updatedAt: new Date()
          }
      ],{})
  },

  async down (queryInterface, Sequelize) {

  }
};
