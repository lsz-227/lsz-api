'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('MonthPrices', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      month: {
        type: Sequelize.DATE,
          allowNull: false,
      },
      userID: {
        type: Sequelize.INTEGER,
          allowNull: false,
      },
      totalPrice: {
        type: Sequelize.FLOAT,
          allowNull: false,
          defaultValue: 0,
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
    await queryInterface.addIndex('MonthPrices', {
        fields: ['month','userID'],
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('MonthPrices');
  }
};