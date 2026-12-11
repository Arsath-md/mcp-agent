import {createServer} from "node:http"
import "dotenv/config"
import {createMcpHandler} from "@modelcontextprotocol/server"
import { toNodeHandler , localhostHostValidation ,localhostOriginValidation} from "@modelcontextprotocol/node"

import { telegramtools } from "./tools/telegramtool.js"

const handler =createMcpHandler(telegramtools)
const nodehandle = toNodeHandler(handler)

const hostvalidation = localhostHostValidation();
const originvalidation = localhostOriginValidation();

const PORT =process.env.PORT||3000;
 
createServer((req,res)=>{

// if(!hostvalidation(req , res)) return;
// if(!originvalidation(req,res)) return; 
nodehandle(req,res);

}).listen(PORT,"0.0.0.0",()=>{
    console.log("server is running in the port "+ PORT);
    
})
