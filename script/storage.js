// what is sessionStorage? 
// Session Storage also stores key–value data in the browser,
// but only for the current tab or session.
// When you close the tab or browser, the data is deleted automatically.

// Data exists only while the tab is open.
// If you open the same site in another tab, it gets a fresh session storage.
// Capacity: similar to local storage (around 5 MB).


// Storing temporary form data while filling a multi-step form.

// Keeping track of login session or temporary user actions.

// what is localStorage ?
// Local Storage is a built-in browser feature that allows you to store data in the user's browser permanently (until you delete it manually or clear browser data).

// Data stays even after closing or reopening the browser.

// Data is stored per domain (each website has its own storage area).

// Capacity: around 5–10 MB depending on the browser.

// Storing user preferences, like theme color or language.

// Saving items in a shopping cart that should remain after refreshing or closing the browser.

const hadleAddToStorage =()=>{
  const name =  document.getElementById('name').value;
  const id =  document.getElementById('id').value;
  const data  = JSON.stringify({name,id})
  // why we can not set direct object 
  //localStorage takes two parameters 
  //what happen if we use same id 
  localStorage.setItem(id,data)
}

const storedItem = localStorage.getItem(1223)
console.log(storedItem)


const handleclear = () =>{
  // console.log('okay')
  localStorage.clear()
}