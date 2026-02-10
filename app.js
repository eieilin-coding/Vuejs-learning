const app=Vue.createApp({
    data(){
        return {
            books:[
                {
                    title:"you don't know js",
                    author:"Hlaing Min Than",
                    age:20,
                    img:"imgs/php1.jpg",
                    isFav:true
                }, 
                {
                    title:"Book2",
                    author:"aung aung",
                    age:25,
                    img:"imgs/php2.jpg",
                    isFav:false
                },
                {
                    title:"Book3",
                    author:"Kyaw Kyaw",
                    age:50,
                    img:"imgs/php3.jpg",
                    isFav:true
                },
            ],            
            showBook:true,
            link:"https://google.com"
        }
    }, 
    methods:{
       clickHandler(book) {
        book.isFav=!book.isFav;
       }
    },
    computed:{
        filteredBooks(){
            return this.books.filter(book=>{
                return book.isFav;
            });
        }
    }
});

app.mount('#app');