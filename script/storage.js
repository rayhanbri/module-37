const hadleAddToStorage =()=>{
  const name =  document.getElementById('name').value;
  const id =  document.getElementById('id').value;

  const data  = JSON.stringify({name,id})

  localStorage.setItem(id,data)
}

const storedItem = localStorage.getItem(1223)
console.log(storedItem)


const handleclear = () =>{
  // console.log('okay')
  localStorage.clear()
}