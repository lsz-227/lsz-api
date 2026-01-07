const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const adminAuth = require('./middlewares/admin-auth');
require('dotenv').config();

const indexRouter = require('./routes/index');
const adminUsersRouter = require('./routes/admin/users');
const adminUserGroupsRouter = require('./routes/admin/user_groups');
const adminCategoriesRouter = require('./routes/admin/categories');
const adminAuthRouter = require('./routes/admin/auth');

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/admin/users', adminAuth,adminUsersRouter);
app.use('/admin/user_groups',adminAuth, adminUserGroupsRouter);
app.use('/admin/categories',adminAuth, adminCategoriesRouter);
app.use('/admin/auth', adminAuthRouter);

module.exports = app;
