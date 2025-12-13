const vercelToken = "zMNH73hRrGogsaA3PffzFUPw";


const deployBtn = document.getElementById("deployBtn");
const toast = document.getElementById("toast");


deployBtn.addEventListener("click", handleDeploy);


function showToast(msg){
toast.textContent = msg;
toast.classList.add("show");
setTimeout(()=>toast.classList.remove("show"),3000);
}


async function handleDeploy(){
const siteName = document.getElementById('siteName').value.trim();
const fileEl = document.getElementById('htmlFile');
const out = document.getElementById('result');


if(!siteName || !fileEl.files.length){
showToast("Isi nama & file HTML");
return;
}


const html = await fileEl.files[0].text();


const payload = {
name: siteName,
files: [{ file: "Index.html", data: html }]
};


out.textContent = "Deploying...";


const res = await fetch("https://api.vercel.com/v13/deployments",{
method:"POST",
headers:{
Authorization:`Bearer ${vercelToken}`,
"Content-Type":"application/json"
},
body: JSON.stringify(payload)
});


const json = await res.json();
out.innerHTML = json.url
? `Berhasil: <a href="https://${json.url}" target="_blank">${json.url}</a>`
: "Deploy gagal";
}


$(function(){
$('#particles').particleground({
dotColor:'#bb86fc',
lineColor:'#6a00ff'
});
});
