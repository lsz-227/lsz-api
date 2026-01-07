'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Order.init({
    userID: {
        type:DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notNull:{msg:"用户ID必须存在"},
            notEmpty:{msg:"用户ID不能为空"},
            min:{args:0,msg:"用户ID必须大于等于0"}
        }
    },
    creationDate:{
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
            notNull:{msg:"创建日期必须存在"},
            notEmpty:{msg:"创建日期不能为空"}
        }
    },
    deliveryDate:{
        type: DataTypes.DATE,
    },
    totalPrice: {
        type:DataTypes.FLOAT,
        allowNull: false,
        validate: {
            notNull:{msg:"总价必须存在"},
            notEmpty:{msg:"总价不能为空"},
            min:{args:0,msg:"价格必须大于等于0"}
        }
    },
    state: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notNull:{msg:"状态必须存在"},
            notEmpty:{msg:"状态不能为空"},
            isInt:{msg:"排序必须是整数"}
        }
    }
  }, {
    sequelize,
    modelName: 'Order',
  });
  return Order;
};