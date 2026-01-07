const express = require('express');
const router = express.Router();
const {User} = require('../../models');
const {Op} = require('sequelize');
const {NotFound} = require('http-errors');
const {success, failure} = require("../../utils/response");



//返回用户的所有信息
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
        if(query.userName){
            //模糊搜索条件
            condition.where = {
                userName:{
                    [Op.like]: `%${query.userName}%`
                }
            };
        }
        if(query.userGroup){
            //模糊搜索条件
            condition.where = {
                userGroup:{
                    [Op.eq]: query.userGroup
                }
            };
        }

        if(query.phone){
            //模糊搜索条件
            condition.where = {
                phone:{
                    [Op.eq]: query.phone
                }
            };
        }
        
        const {count,rows} = await User.findAndCountAll(condition);
        success(res,'用户查询成功',{count:count,rows:rows});
    }catch(error){
        failure(res, error);
    }
});

//查询单个用户
router.get('/:id',async function(req,res){
    try{
        const user = await getUser(req);
        success(res,'查询单个用户成功',{user});
    }catch(error){
        failure(res, error);
    }
})

//创建用户
router.post('/',async function(req,res){
    try{
        const body = filterBody(req);
        const user = await  User.create(body);
        success(res,"创建用户成功",{user});
    }catch (error) {
        failure(res,error);
    }
})

//删除用户
/*
router.delete('/:id',async function(req,res){
    try{
        const user = await getUser(req);
        await user.destroy();
        success(res,'用户删除成功',{user});
    }catch (error) {
        failure(res, error);
    }
})
*/

//更新用户
router.put('/:id',async function(req,res){
    try{
        const body =  filterBody(req);
        const user = await getUser(req);
        await user.update(body);
        success(res,"用户更新成功",{user});
    }catch(error){
        failure(res,error);
    }
})

//白名单过滤
function filterBody(req){
    return {
        userName:req.body.userName,
        password:req.body.password,
        userGroup:req.body.userGroup,
        phone:req.body.phone,
        description:req.body.description,
        role:req.body.role,
        avatar:req.body.avatar,
    }
}

//公共函数，查询用户
async function getUser(req){
    const {id} = req.params;
    const user = await User.findByPk(id);
    if(!user){
        throw new NotFound(`id为${id}的用户未找到`);
    }
    return user;
}

module.exports = router;
