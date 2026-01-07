'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Category extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Category.init({
    categoryName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull: {msg:"分类名必须存在"},
            notEmpty:{msg:"分类名不能为空"},
            len:{args:[1,45],msg:"长度必须在 1~45之间"}
        }
    },
    rank:{
        type:DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notNull: {msg:"排序必须存在"},
            notEmpty:{msg:"排序名不能为空"},
            isInt:{msg:"排序必须是整数"},
            min:{args:[1],msg:"排序必须大于等于1"}
        }
    }
  }, {
    sequelize,
    modelName: 'Category',
  });
  return Category;
};