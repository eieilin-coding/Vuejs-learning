let getTodos=(resource)=> {
    return new Promise((resolve, reject)=> {
         let request = new XMLHttpRequest();

    request.addEventListener("readystatechange", ()=> {
        if(request.readyState===4 && request.status===200)
        {
            let datas=JSON.parse(request.responseText); //change JSON to object
            resolve(datas);
        } else if (request.status === 404){
            reject("Something went wrong!")
        }
    })
    
    request.open("GET", resource);
    request.send();
    })   
}

getTodos("todos/mgmg.json")
.then((data)=> {
    console.log(data);
    return getTodos("todo/mgmg.json");
})
.then((data)=> {
    console.log(data);
})
.catch((err)=>{
    console.log(err)
});

