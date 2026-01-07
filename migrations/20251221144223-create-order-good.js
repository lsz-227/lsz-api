'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('OrderGoods', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      goodName: {
        type: Sequelize.STRING,
          allowNull: true,
      },
      price: {
        type: Sequelize.FLOAT,
          allowNull: true,
      },
      unit: {
        type: Sequelize.STRING,
          allowNull: true,
      },
      count: {
        type: Sequelize.FLOAT,
          allowNull: true,
      },
      totalPrice: {
        type: Sequelize.FLOAT,
          allowNull: true,
      },
      orderID: {
        type: Sequelize.INTEGER,
          allowNull: false,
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
    await queryInterface.addIndex(
        'OrderGoods', {
            fields: ['orderID'],
        });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('OrderGoods');
  }
};