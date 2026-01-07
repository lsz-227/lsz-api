'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    const users = [];
    const count = 100;
    for (let i = 0; i <=count; i++) {
        const user = {
            userName:`用户名${i}`,
            userGroup:0,
            phone: '1234567890',
            createdAt: new Date(),
            updatedAt: new Date()
        };
        users.push(user);
    }
    await queryInterface.bulkInsert('Users',users,{});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('Users',null, {});
  }
};
