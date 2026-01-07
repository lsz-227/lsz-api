'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MonthPrice extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  MonthPrice.init({
    month: {
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
            notNull:{msg:"年月必须存在"},
            notEmpty:{msg:"年月不能为空"}
        }
    },
    userID:{
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notNull:{msg:"用户ID必须存在"},
            notEmpty:{msg:"用户ID不能为空"},
            isInt:{msg:"排序必须是整数"}
        }
    },
    totalPrice: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate: {
            notNull:{msg:"总价必须存在"},
            notEmpty:{msg:"总价不能为空"},
            min:{args:0,msg:"价格必须大于等于0"}
        }
    }
  }, {
    sequelize,
    modelName: 'MonthPrice',
  });
  return MonthPrice;
};