document.getElementById("img").setAttribute("src","img/download.jpeg");
        const srcvalue = document.getElementById("img");
        console.log(srcvalue.src);
        console.log(srcvalue.getAttribute("src"));

        // create element 
        const li = document.createElement("li");
        li.textContent = "new items";
        document.getElementById("list").appendChild(li);
        // remove element 
         const box = document.getElementById("removeMe");
        box.remove();

        //  settimeout
        function sayhi() {
          console.log("hi after 2 second");      
        } 
         setTimeout(sayhi , 3000) 