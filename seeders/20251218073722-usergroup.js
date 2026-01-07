'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
      const userGroups = [];
      const count = 30;
      for (let i = 0; i < count; i++) {
          const userGroup = {
              groupName:`用户组名${i}`,
              description:`这是用户组的描述`,
              createdAt: new Date(),
              updatedAt: new Date()
          }
          userGroups.push(userGroup);
      }
      await queryInterface.bulkInsert('UserGroups', userGroups);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('UserGroups', null, {});
  }
};
