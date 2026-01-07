'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userName: {
        type: Sequelize.STRING,
          allowNull: false,
      },
      password: {
          type: Sequelize.STRING,
          allowNull: false,
      },
      userGroup: {
        type: Sequelize.INTEGER,
          allowNull: false,
      },
      phone: {
        type: Sequelize.STRING,
          allowNull: false,
      },
        description:Sequelize.STRING,
        role:{
          type: Sequelize.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
      await queryInterface.addIndex(
          'Users',{
              fields: ['userName'],
              unique: true,
          }
      );
      await queryInterface.addIndex(
          'Users',{
              fields: ['phone'],
              unique: true,
          }
      );
      await queryInterface.addIndex(
          'Users',{
              fields: ['role'],
          }
      );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users');
  }
};