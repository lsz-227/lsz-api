'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require('bcryptjs');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init({
      userName:{
          type: DataTypes.STRING,
          allowNull: false,
          validate:{
              notNull:{msg:"用户名必须存在"},
              notEmpty:{msg:"用户名不能为空"},
              len:{
                  args:[2,45],
                  msg:"用户名必须在2~45个字符之间"
              },
              async isUnique(value) {
                  const user = await User.findOne({ where: { userName: value } })
                  if (user) {
                      throw new Error('用户名已经存在。');
                  }
              }

          }
      },
      password:{
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
              is:{
                  args:/^(?=.*[a-zA-Z]).+$/,
                  msg:"密码必须含有一个英文字母"
              },
              set(value) {
                  // 检查是否为空
                  if (!value) {
                      throw new Error('密码必须填写。');
                  }

                  // 检查长度
                  if (value.length < 6 || value.length > 45) {
                      throw new Error('密码长度必须是6 ~ 45之间。');
                  }

                  // 如果通过所有验证，进行hash处理并设置值
                  this.setDataValue('password', bcrypt.hashSync(value, 10));
              }
          }
      },
      userGroup:{
          type: DataTypes.INTEGER,
          allowNull: false,
          validate: {
              notNull:{msg:"用户组id必须存在"},
              notEmpty:{msg:"用户ID不能为空"},
              isInt:{msg:"用户组ID必须是整数"},
          }
      },
      phone: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
              notNull:{msg:"手机号必须存在"},
              notEmpty:{msg:"手机号不能为空"},
              len:{
                  args:[11,11],
                  msg:"手机号长度必须为11位"
              },
              isNumeric: {msg:"手机号必须为数字"},
              isMobilePhone: {
                  args: "zh-CN", // 仅验证国内手机号
                  msg: "请输入有效的11位国内手机号"
              },
              async isUnique(value) {
                  const user = await User.findOne({ where: { phone: value } })
                  if (user) {
                      throw new Error('该电话已经存在');
                  }
              }
          }
      },
      description: {
          type: DataTypes.STRING,
          validate: {
              len:{args:[0,250],msg:"描述信息的长度必须在250之内"}
          }
      },
      role:{
          type: DataTypes.INTEGER,
          allowNull: false,
          validate: {
              notNull:{msg:"用户角色必须存在"},
              notEmpty:{msg:"用户角色不能为空"},
              isInt:{msg:"用户组ID必须是整数"},
              isIn:{args:[[0,10,20,100]],msg:"用户权限必须为0-未认证用户，10-普通用户，20-员工，100-管理员"}
          }
      },
      avatar: {
          type: DataTypes.STRING,
          validate: {
              isUrl: {msg: '图片地址不正确。'}
          }
      }
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};