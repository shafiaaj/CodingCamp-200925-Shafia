const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const listEl = document.getElementById('taskList');
const remainingEl = document.getElementById('remaining');
const saveBtn = document.getElementById('saveBtn');
const clearAll = document.getElementById('clearAll');


let tasks = JSON.parse(localStorage.getItem('baliTasks') || '[]');


function render(){
listEl.innerHTML = '';
tasks.forEach((t, idx) => {
const li = document.createElement('li');
li.className = 'task' + (t.done ? ' completed' : '');


const label = document.createElement('label');
const cb = document.createElement('input');
cb.type = 'checkbox'; cb.checked = !!t.done;
cb.addEventListener('change', () => { tasks[idx].done = cb.checked; save(false); render(); });


const span = document.createElement('span');
span.className = 'text';
span.textContent = t.text;


label.appendChild(cb);
label.appendChild(span);


const controls = document.createElement('div');
controls.className = 'controls';


const editBtn = document.createElement('button');
editBtn.className = 'btn edit';
editBtn.textContent = 'Edit';
const delBtn = document.createElement('button');
delBtn.className = 'btn delete';
delBtn.textContent = 'Hapus';
delBtn.addEventListener('click', () => { tasks.splice(idx,1); save(); render(); });


controls.appendChild(editBtn);
controls.appendChild(delBtn);


li.appendChild(label);
li.appendChild(controls);


listEl.appendChild(li);
});


const remaining = tasks.filter(t=>!t.done).length;
remainingEl.textContent = `${remaining} kegiatan tersisa`;
}


function addTask(){
const v = input.value.trim();
if(!v) return;
tasks.push({ text: v, done: false });
input.value = '';
save();
render();
input.focus();
}


function editTask(i){
const newText = prompt('Edit kegiatan:', tasks[i].text);
if(newText === null) return;
tasks[i].text = newText.trim() || tasks[i].text;
save(); render();
}


function save(auto = true){
localStorage.setItem('baliTasks', JSON.stringify(tasks));
if(!auto) console.log('Saved');
}


addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', e => { if(e.key === 'Enter') addTask(); });
saveBtn.addEventListener('click', () => { save(false); alert('Tersimpan di localStorage.'); });
clearAll.addEventListener('click', e => { e.preventDefault(); if(confirm('Hapus semua kegiatan?')){ tasks = []; save(); render(); } });


render();