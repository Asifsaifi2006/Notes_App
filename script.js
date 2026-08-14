let createBtn = document.querySelector('.createBtn');
let notes = document.querySelector('.notes');
let container = document.querySelector('.container');

let notesArr = []

function createNote(text = ""){
    let noteCard = document.createElement('div');
    noteCard.classList.add('note-card');

    let note = document.createElement('textarea');
    note.setAttribute("placeholder", "Take notes here...")
    note.classList.add('note');
    note.value = text;

    let noteActions = document.createElement('div');
    noteActions.classList.add('note-actions');

    let deleteImg = document.createElement('img');
    deleteImg.src = 'images/delete.png';
    deleteImg.classList.add('deleteImg');
    deleteImg.alt = 'Delete note';

    let saveImg = document.createElement('img');
    saveImg.src = "images/unchecked.png";
    saveImg.classList.add('saveImg');
    saveImg.alt = 'Save note';

    noteActions.appendChild(deleteImg);
    noteActions.appendChild(saveImg);
    noteCard.appendChild(note);
    noteCard.appendChild(noteActions);
    notes.appendChild(noteCard);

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
        notes.removeChild(noteCard);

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
