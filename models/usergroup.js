'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserGroup extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  UserGroup.init({
      groupName:{
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
              notNull: {
                  msg:'标题必须存在'
              },
              notEmpty:{
                  msg:'标题不能为空'
              },
              len:{
                  args:[2,45],
                  msg:'标题长度要在2~45个字符之间'
              }
          }
      },
          description:{
          type: DataTypes.STRING,
          validate: {
              len:{
                  args:[0,250],
                  msg:'描述的长度必须在一百之内'
              }
          }
      }
  }, {
    sequelize,
    modelName: 'UserGroup',
  });
  return UserGroup;
};