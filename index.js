import dotenv from "dotenv";
import{ChatGroq} from "@langchain/groq";
import raedline from "readline";

dotenv.config();

const model = new chatGroq({
    model:"qwen/qwen3.8-27b",
    apiKey: process.env.GROQ_API_KEY
});
const rl= readline.createInterface({
    input: process.stdin,
    output:process.stdout
})

const message =[]
while(true){
    const input =await rl.question("Please enter your message:")
    if(userInput =="/bye")
        {
            break;
        }

message.push({role:"user",content:input})

const response = await model.invoke(message)

message.push({role:"assistant",content:response.output_text})

console.log("Assistant:",response.content)
    }
rl.close()