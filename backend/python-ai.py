from fastapi import FastAPI
from pydantic import BaseModel
from langchain_huggingface import ChatHuggingFace, HuggingFacePipeline
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage
import os

os.environ['HF_HOME'] = 'D:/huggingface_cache'

app = FastAPI()

llm = HuggingFacePipeline.from_model_id(
    model_id="TinyLlama/TinyLlama-1.1B-Chat-v1.0",
    task="text-generation",
    pipeline_kwargs=dict(
        temperature=0.5,
        max_new_tokens=150,
    )
)

model = ChatHuggingFace(llm=llm)

chat_history = [
    SystemMessage(content="You are a helpful AI assistant")
]
# This is a request body model using Pydantic.
# “Whenever someone sends a POST request to this API,
# the request must contain a JSON with a field called message (string).”
class ChatRequest(BaseModel):
    message: str

# That @ is called a decorator in Python.  “Attach this function to a web route.”
@app.post("/ai")
async def chat(request: ChatRequest):
    chat_history.append(HumanMessage(content=request.message))
    result = model.invoke(chat_history)
    chat_history.append(AIMessage(content=result.content))
    return {"reply": result.content}
