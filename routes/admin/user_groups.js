const express = require('express');
const router = express.Router();
const {UserGroup} = require('../../models');
const {Op} = require('sequelize');
const {NotFound} = require('http-errors');
const {success, failure} = require("../../utils/response");



//返回用户组的所有信息
router.get('/',async function(req,res){
   try{

       //获取页数(默认第一页)
       const currentPage = Math.abs(Number(req.query.currentPage)) || 1;
       //每页显示多少条数据(默认为5)
       const pageSize = Math.abs(Number(req.query.pageSize)) || 5;
       //计算offest
       const offset = (currentPage - 1) * pageSize;
       //提取模糊搜索参数
       const query = req.query;
       //定义查询条件
       const condition = {
           order:[['id','DESC']],
           limit:pageSize,
           offset:offset,
       };

       //判断是否进行模糊搜索
       if(query.groupName){
           //模糊搜索条件
            condition.where = {
                groupName:{
                    [Op.like]: `%${query.groupName}%`
                }
            };
       }
       const {count,rows} = await UserGroup.findAndCountAll(condition);
       success(res,'用户组查询成功',{count:count,rows:rows});
   }catch(error){
        failure(res, error);
   }
});

//查询单个用户组
router.get('/:id',async function(req,res){
    try{
        const userGroup = await getUserGroup(req);
        success(res,'查询单个用户组成功',{userGroup});
    }catch(error){
        failure(res, error);
    }
})

//创建用户组
router.post('/',async function(req,res){
    try{
        const body = filterBody(req);
        const userGroup = await  UserGroup.create(body);
        success(res,"创建用户组成功",{userGroup});
    }catch (error) {
        failure(res,error);
    }
})

//删除用户组
router.delete('/:id',async function(req,res){
    try{
        const userGroup = await getUserGroup(req);
        await userGroup.destroy();
        success(res,'用户组删除成功',{userGroup});
    }catch (error) {
        failure(res, error);
    }
})

//更新用户组
router.put('/:id',async function(req,res){
    try{
        const body =  filterBody(req);
        const userGroup = await getUserGroup(req);
        await userGroup.update(body);
        success(res,"用户组更新成功",{userGroup});
    }catch(error){
       failure(res,error);
    }
})

//白名单过滤
function filterBody(req){
    return {
        groupName:req.body.groupName,
        description:req.body.description
    }
}

//公共函数，查询用户组
async function getUserGroup(req){
    const {id} = req.params;
    const userGroup = await UserGroup.findByPk(id);
    if(!userGroup){
        throw new NotFound(`id为${id}的用户组未找到`);
    }
    return userGroup;
}

module.exports = router;
