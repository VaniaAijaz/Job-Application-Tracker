let mongo = require("mongoose")
require("dotenv").config();
let db_url = process.env.URL

let my_db_connection = async function(){
    mongo.connect(db_url)
}
module.exports = my_db_connection;