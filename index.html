
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Technician Daily Report</title>
<style>
*{box-sizing:border-box}
body{font-family:Arial,sans-serif;background:#f1f5f9;margin:0;padding:18px;color:#172033}
main{max-width:650px;margin:auto}
h1{color:#174ea6;font-size:27px}
.card{background:white;padding:20px;border-radius:15px;box-shadow:0 4px 18px #0001}
.roles{display:flex;gap:10px;margin-bottom:20px}
button{cursor:pointer}
.role{flex:1;padding:13px;border:1px solid #bbb;border-radius:9px;background:white;font-weight:bold}
.role.active{background:#e5efff;border:2px solid #1765d1;color:#174ea6}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:13px}
label{display:block;font-weight:bold;font-size:14px;margin:12px 0 6px}
input,select{width:100%;padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:16px;background:white}
h3{color:#174ea6;border-top:1px solid #eee;padding-top:18px;margin-top:22px}
.submit{width:100%;padding:15px;background:#1765d1;color:white;border:0;border-radius:9px;font-size:17px;font-weight:bold;margin-top:22px}
#status{margin-top:15px;padding:12px;border-radius:8px;display:none}
.ok{display:block!important;background:#dcfce7;color:#166534}
.err{display:block!important;background:#fee2e2;color:#991b1b}
[hidden]{display:none!important}
@media(max-width:500px){.grid{grid-template-columns:1fr}body{padding:12px}.card{padding:15px}}
</style>
</head>
<body>
<main>
<h1>Technician Daily Report</h1>
<p>Submit your daily QT or RT report.</p>
<form class="card" id="form">
<div class="roles">
<button type="button" class="role active" data-role="QT">QT Technician</button>
<button type="button" class="role" data-role="RT">RT Technician</button>
</div>
<input type="hidden" name="role" value="QT">

<div class="grid">
<div><label>Reporting Date *</label><input type="date" name="reportDate" required></div>
<div><label>Technician Name *</label><input name="technicianName" required></div>
<div><label>Component Name *</label>
<select name="componentName" required>
<option value="">Select</option>
<option>Display</option><option>Motherboard</option><option>Battery</option>
<option>Camera</option><option>Charging Port</option><option>Speaker</option><option>Other</option>
</select></div>
<div><label>Process Type *</label>
<select name="processType" required>
<option value="">Select</option><option>Repair</option><option>Testing</option>
<option>QC</option><option>Rework</option><option>Other</option>
</select></div>
</div>

<section id="qt">
<h3>QT Report Details</h3>
<div class="grid">
<div><label>Total Attempt *</label><input type="number" min="0" step="1" name="totalAttempt" required></div>
<div><label>Total QC Pass *</label><input type="number" min="0" step="1" name="totalQcPass" required></div>
<div><label>Total QC Fail *</label><input type="number" min="0" step="1" name="totalQcFail" required></div>
<div><label>Pass Rate</label><input name="passRate" readonly></div>
</div>
</section>

<section id="rt" hidden>
<h3>RT Report Details</h3>
<div class="grid">
<div><label>Total Attempted *</label><input type="number" min="0" name="totalAttempted"></div>
<div><label>False Issue *</label><input type="number" min="0" name="falseIssue"></div>
<div><label>Sent to Vendor *</label><input type="number" min="0" name="sentToVendor"></div>
<div><label>Recircle Service *</label><input type="number" min="0" name="recircleService"></div>
<div><label>Retired *</label><input type="number" min="0" name="retired"></div>
<div><label>Warranty *</label><input type="number" min="0" name="warranty"></div>
<div><label>Total Received *</label><input type="number" min="0" name="totalReceived"></div>
</div>
</section>
<button class="submit" type="submit" id="send">Submit Daily Report</button>
<div id="status" role="status"></div>
</form>
</main>

<script>
const f=document.getElementById('form');
const qt=document.getElementById('qt'),rt=document.getElementById('rt');
const statusBox=document.getElementById('status');
const qtNames=['totalAttempt','totalQcPass','totalQcFail'];
const rtNames=['totalAttempted','falseIssue','sentToVendor','recircleService','retired','warranty','totalReceived'];

function setRole(role){
 f.elements.role.value=role;
 document.querySelectorAll('.role').forEach(b=>b.classList.toggle('active',b.dataset.role===role));
 qt.hidden=role!=='QT';rt.hidden=role!=='RT';
 qtNames.forEach(n=>f.elements[n].required=role==='QT');
 rtNames.forEach(n=>f.elements[n].required=role==='RT');
 statusBox.className='';statusBox.textContent='';
}
document.querySelectorAll('.role').forEach(b=>b.addEventListener('click',()=>setRole(b.dataset.role)));

function rate(){
 const total=Number(f.elements.totalAttempt.value),pass=Number(f.elements.totalQcPass.value);
 f.elements.passRate.value=f.elements.totalAttempt.value!==''&&total>0&&f.elements.totalQcPass.value!==''?(pass/total*100).toFixed(2)+'%':'';
}
['totalAttempt','totalQcPass'].forEach(n=>f.elements[n].addEventListener('input',rate));

const now=new Date();
f.elements.reportDate.value=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);

f.addEventListener('submit',async e=>{
 e.preventDefault();
 statusBox.className='';statusBox.textContent='';
 const data=Object.fromEntries(new FormData(f).entries());
 const role=data.role, fields=role==='QT'?qtNames:rtNames;
 for(const n of fields){
   if(data[n]===''||!Number.isInteger(Number(data[n]))||Number(data[n])<0){
     statusBox.className='err';statusBox.textContent='Please enter valid whole numbers in all required fields.';return;
   }
   data[n]=Number(data[n]);
 }
 if(role==='QT'&&data.totalAttempt!==data.totalQcPass+data.totalQcFail){
   statusBox.className='err';statusBox.textContent='QC Pass plus QC Fail must equal Total Attempt.';return;
 }
 if(role==='QT'&&data.totalAttempt===0){
   statusBox.className='err';statusBox.textContent='Total Attempt must be greater than zero.';return;
 }
 data.submittedAt=new Date().toISOString();
 const btn=document.getElementById('send');
 btn.disabled=true;btn.textContent='Submitting...';
 try{
   const response=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   const result=await response.json();
   if(!response.ok||!result.success)throw new Error(result.error||'Submission was not confirmed.');
   statusBox.className='ok';statusBox.textContent='Report submitted successfully!';
   f.reset();setRole(role);
   const d=new Date();f.elements.reportDate.value=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
   rate();
 }catch(err){
   statusBox.className='err';statusBox.textContent=err.message||'Submission failed. Please try again.';
 }finally{btn.disabled=false;btn.textContent='Submit Daily Report';}
});
setRole('QT');
</script>
</body>
</html>
