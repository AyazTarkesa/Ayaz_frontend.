
        //validation form
        const modal = document.getElementById("MyModal");
        const openModal = document.getElementById("openModal");
        const closeBtn =document.getElementById("close")

           // Open the modal
openModal.addEventListener("click", () => {
    modal.showModal();
});

// Close when clicking a Close button (Recommended)
closeBtn.addEventListener("click", () => {
    modal.close();
  
});
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.close();
    }
});            

            function validForm()
            {
            if(document.frm.fname.value=="")
            {
            alert('Please Enter Your Name')
            document.frm.fname.focus();
            return false;    
            }
            }

            //loader 
            function mainFunction()
            {
                    setTimeout(display,"1500");
            }

            function display()
     
            {
        document.getElementById("loader").style="display:none";
        document.getElementById("main").style="display:block";
            }
            
            //mobile menu
        const menu = document.getElementById("mmenu");
        const openMenu = document.getElementById("open-menu")

        openMenu.addEventListener("click",() =>
        {
             menu.classList.toggle("active");
        });
           {
            

           }

      const my = document.getElementById("im");

      my.addEventListener("click",() =>
      {

             // document.body.style.backgroundColor = "red";


               // 1. Generate random numbers between 0 and 255 for Red, Green, and Blue
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);

      // 2. Apply the random RGB color to the body
      document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
      }
    
    
    )