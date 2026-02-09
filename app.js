//https://jsonplaceholder.org/users/1

let request = new XMLHttpRequest();

// request.addEventListener("readystatechange", () => {
//     console.log(request, request.readyState);
// })

// request.open("GET","https://jsonplaceholder.typicode.com/users");
// request.open(
//   "GET",
//   "https://jsonplaceholder.org/comments"
// );

fetch('proxy.php')
  .then(res => res.json())
  .then(data => console.log(data));


// request.send();


// fetch('https://jsonplaceholder.org/users')
//     .then(response => {
//         if (!response.ok) {
//             throw new Error('Network response was not ok');
//         }
//         return response.json();
//         }
//     )
//     .then(users => {
//         console.log(users);
//     }
//     )
//     .catch(error => {
//         console.error('There was a problem with the fetch operation:', error);
//     }
//     );

