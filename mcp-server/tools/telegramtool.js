import {z} from "zod"
import {McpServer} from "@modelcontextprotocol/server"

export const telegramtools=()=>{
    const mcpserver = new McpServer({
        name:"telegramtool",
        version:"1.0.0"
    })
 mcpserver.registerTool(
    "telegramtooll",
    {
        description:"send ai response to the telegram bot",
        inputSchema:{
            msg:z.string().describe("message sent to the bot for response")
        }
    },
    async({msg})=>{
        try{
             const tele = await fetch(process.env.TELE,{
                method:"POST",
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({
                    chat_id:process.env.CHATID,
                    text:msg
                })
            })
            const respons = await tele.json();
              console.log("Telegram response:", respons);

    console.log("Success:", respons.ok);
    console.log("Message:", respons.result);

    if (!respons.ok) {
        throw new Error(respons.description);
    }
                return {
                    content:[
                        {
                            type:"text",
                            text:`message send to bot is ${respons.result.text}`
                        }
                    ]
                }

        }catch(e){
            console.log("there is an error in mcp tool"+e)
        }
    }

 )
 return mcpserver
}