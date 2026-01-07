'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Categories',[
        {categoryName:"肉类",rank:1,createdAt: new Date(), updatedAt: new Date()},
        {categoryName:"蔬菜",rank:2,createdAt: new Date(), updatedAt: new Date()},
        {categoryName:"火锅料",rank:3,createdAt: new Date(), updatedAt: new Date()},
        {categoryName:"海鲜",rank:4,createdAt: new Date(), updatedAt: new Date()},
    ],{});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Categories', null, {});
  }
};
