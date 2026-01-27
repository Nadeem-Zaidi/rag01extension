const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);
inputEl.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});

let global_answer=""

function addTypingIndicator() {
  const div = document.createElement("div");
  div.className = "message bot";

  const typing = document.createElement("div");
  typing.className = "typing";

  for (let i = 0; i < 3; i++) {
    const dot = document.createElement("span");
    dot.className = "typing-dot";
    typing.appendChild(dot);
  }

  div.appendChild(typing);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  return div;
}
function explainMore(messageDiv) {
  const btn=document.createElement("button")
  btn.textContent=">"
  btn.className="explain_more"
  messageDiv.appendChild(btn);
}

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  const content = document.createElement("div");
  content.className = "message-text";
  content.innerHTML = marked.parse(text);
  div.appendChild(content);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}



async function api_post_request(url,body_content){
  try{
    const response=await fetch(url,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(body_content)
    })
    if(!response.ok){
      throw new Error(`HTTP error ${response.status}`)
    }

    const data=await response.json()
    return data


  }catch(error){
    throw error
  }

}

async function noRag(text){
  const url="http://3.110.185.200:3000/api/chat/details"
  const noRagInText=text.includes("NORAGEXPLANATION")
  if(noRagInText){
    const textIntoList=text.split("-")
    const question=textIntoList[1]
    addMessage(`${question}--${global_answer}`, "user")
  }
}

async function sendMessage()  {
  const user_text = inputEl.value.trim();
  if (!user_text) return;
  addMessage(user_text, "user");
  inputEl.value = "";
  const loadingMsg = addTypingIndicator();
  loadingMsg.classList.add("loading");

  try {
    const url="http://3.110.185.200:3000/api/chat/"
    
    const res=await api_post_request(url,{ question: user_text })
    loadingMsg.remove();
    const answer=res.answer;
 
    addMessage(answer,"bot");
  
  } catch (err) {
    console.error(err);
    loadingMsg.remove();
    addMessage("⚠️ Error connecting to server", "bot",false);
  }

}

