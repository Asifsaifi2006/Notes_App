let createBtn = document.querySelector('.createBtn');
let notes = document.querySelector('.notes');
let container = document.querySelector('.container');

let notesArr = []

function createNote(text = ""){
    let note = document.createElement('textarea');
    note.setAttribute("placeholder", "Take notes here...")
    note.classList.add('note');
    note.value = text;

    let deleteImg = document.createElement('img');
    deleteImg.src = 'images/delete.png';
    deleteImg.classList.add('deleteImg');

    let saveImg = document.createElement('img');
    saveImg.src = "images/unchecked.png";
    saveImg.classList.add('saveImg');

    notes.appendChild(note);
    notes.appendChild(deleteImg);
    notes.appendChild(saveImg);

    container.scrollTop = container.scrollHeight;
    
    let isChecked = false;
    saveImg.addEventListener('click', ()=>{

        isChecked = !isChecked;
        
        if(isChecked){
            saveImg.src = 'images/checked.png';

            let obj = {
                text: note.value,
                src: saveImg.src
            };
            
            const index = notesArr.findIndex(item => item.text === note.value)

            if(index === -1){
                notesArr.push(obj);
            }else{
                notesArr[index] = obj;
            }

            console.log(notesArr)
            alert('Notes Saved Successfully!');

        }else{
            saveImg.src = "images/unchecked.png";
            notesArr = notesArr.filter(item => item.text !== note.value);
            console.log(notesArr);
        }

        saveData();
    });

    deleteImg.addEventListener('click', ()=>{
        notes.removeChild(saveImg);
        notes.removeChild(deleteImg);
        notes.removeChild(note);

        notesArr = notesArr.filter(item => item.text !== note.value);
        saveData();
    });
}

createBtn.addEventListener('click', () => createNote());

function saveData(){
    localStorage.setItem('notes', JSON.stringify(notesArr));
}

function showData(){
    let storedData = JSON.parse(localStorage.getItem('notes'));
    
    notesArr = [...storedData]

    if(storedData){
        storedData.forEach(data =>{
            createNote(data.text);
        });
    }
   
}

showData();
