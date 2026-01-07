'use strict';
const {
  Model, Sequelize
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OrderGood extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  OrderGood.init({
    goodName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull:{msg:"商品名必须存在"},
            notEmpty:{msg:"商品名不能为空"},
            len:{args:[1,45],msg:"长度必须在 1~45之间"}
        }
    },
    price: {
        type:DataTypes.FLOAT,
        allowNull: false,
        validate: {
            notNull:{msg:"价格必须存在"},
            notEmpty:{msg:"价格不能为空"},
            min:{args:0,msg:"价格必须大于等于0"}
        }
    },
    unit:{
        type:DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull:{msg:"单位必须存在"},
            notEmpty:{msg:"单位不能为空"},
            len:{args:[1,10],msg:"长度必须在 1~10之间"}
        }
    },
    count: {
        type:DataTypes.FLOAT,
        allowNull: false,
        validate: {
            notNull:{msg:"数量必须存在"},
            notEmpty:{msg:"数量不能为空"},
            min:{args:0,msg:"数量必须大于等于0"}
        }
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
    orderID: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notNull:{msg:"订单ID必须存在"},
            notEmpty:{msg:"订单ID不能为空"},
            isInt:{msg:"排序必须是整数"},
            min:{args:0,msg:"订单必须大于等于0"}
        }
    }
  }, {
    sequelize,
    modelName: 'OrderGood',
  });
  return OrderGood;
};