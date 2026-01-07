'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Good extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Good.init({
    goodName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull:{msg:"商品名必须存在"},
            notEmpty:{msg:"商品名不能为空"},
            len:{args:[1,45],msg:"长度必须在 1~45之间"}
        }
    },
    price:{
        type:DataTypes.FLOAT,
        allowNull:false,
        validate: {
            notNull:{msg:"价格必须存在"},
            notEmpty:{msg:"价格不能为空"},
            min:{args:0,msg:"价格必须大于等于0"}
        }
    },
    unit: {
        type: DataTypes.STRING,
        allowNull:false,
        validate: {
            notNull:{msg:"单位必须存在"},
            notEmpty:{msg:"单位不能为空"},
            len:{args:[1,10],msg:"长度必须在 1~10之间"}
        }
    },
    category: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notNull:{msg:"所属分类必须存在"},
            notEmpty:{msg:"所属分类不能为空"},
            isInt:{msg:"必须是整数"},
            min:{args:[1],msg:"排序必须大于等于1"}
        }
    },
    available: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        validate: {
            notNull:{msg:"是否有货必须存在"},
            notEmpty:{msg:"是否有货不能为空"}
        }
    },
    image: DataTypes.STRING,
    description: {
        type: DataTypes.STRING,
        validate: {
            len:{args:[1,250],msg:"长度必须在 1~250之间"}
        }
    }
  }, {
    sequelize,
    modelName: 'Good',
  });
  return Good;
};