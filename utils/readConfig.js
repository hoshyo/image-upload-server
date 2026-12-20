console.log('读取配置文件')
const fs = require('fs')
const path = require('path')
const config = JSON.parse(fs.readFileSync(path.join(__dirname, '../config/config.json'), {
    encoding: 'utf-8'
}))

if (process.env.DB_USER !== undefined) config.db.username = process.env.DB_USER
if (process.env.DB_PASSWORD !== undefined) config.db.password = process.env.DB_PASSWORD
module.exports = config
