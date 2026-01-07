const express = require('express');
const router = express.Router();
const {Category} = require('../../models');
const {Op} = require('sequelize');
const {NotFound} = require('http-errors');
const {success, failure} = require("../../utils/response");



//返回分类的所有信息
router.get('/',async function(req,res){
   try{

       //获取页数(默认第一页)
       const currentPage = Math.abs(Number(req.query.currentPage)) || 1;
       //每页显示多少条数据(默认为10)
       const pageSize = Math.abs(Number(req.query.pageSize)) || 10;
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
       if(query.categoryName){
           //模糊搜索条件
            condition.where = {
                categoryName:{
                    [Op.like]: `%${query.categoryName}%`
                }
            };
       }
       const {count,rows} = await Category.findAndCountAll(condition);
       success(res,'分类查询成功',{count:count,rows:rows});
   }catch(error){
        failure(res, error);
   }
});

//查询单个分类
router.get('/:id',async function(req,res){
    try{
        const category = await getCategory(req);
        success(res,'查询单个分类成功',{category});
    }catch(error){
        failure(res, error);
    }
})

//创建分类
router.post('/',async function(req,res){
    try{
        const body = filterBody(req);
        const category = await  Category.create(body);
        success(res,"创建分类成功",{category});
    }catch (error) {
        failure(res,error);
    }
})

//删除分类
router.delete('/:id',async function(req,res){
    try{
        const category = await getCategory(req);
        await category.destroy();
        success(res,'分类删除成功',{category});
    }catch (error) {
        failure(res, error);
    }
})

//更新分类
router.put('/:id',async function(req,res){
    try{
        const body = filterBody(req);
        const category = await getCategory(req);
        await category.update(body);
        success(res,"分类更新成功",{category});
    }catch(error){
       failure(res,error);
    }
})

//白名单过滤
function filterBody(req){
    return {
        categoryName:req.body.categoryName,
        rank:req.body.rank
    }
}

//公共函数，查询分类
async function getCategory(req){
    const {id} = req.params;
    const category = await Category.findByPk(id);
    if(!category){
        throw new NotFound(`id为${id}的分类未找到`);
    }
    return category;
}

module.exports = router;
