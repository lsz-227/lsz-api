'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Goods', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      goodName: {
        type: Sequelize.STRING,
          allowNull: false,
      },
      price: {
        type: Sequelize.FLOAT,
          allowNull: false,
      },
      unit: {
        type: Sequelize.STRING,
          allowNull: false,
      },
      category: {
        type: Sequelize.INTEGER,
          allowNull: false,
      },
      available: {
        type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
      },
      image: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Goods');
  }
};