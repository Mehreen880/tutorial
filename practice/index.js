  
  
  
  
  
  
  let saveEl = document.getElementById("save-el")
  let countEl = document.getElementById("countel")
  
  
  let count = 0;
  function increment(){
    count += 1
    countEl.innerText = count;
  }
  function save(){
   let countStr = count + " - "
   saveEl.innerText += countStr

  

  }