let count = 0;

//select valuer and buttons

const value = document.querySelector("#value");
const btns = document.querySelectorAll(".btn");

btns.forEach(function (btn) {
    btn.addEventListener("click",function (e) {
      const styles = e.currentTarget.classList;
      if(styles.contains('decrease')){
        count--;
      }

      if (styles.contains('increase')) {
        count++;
      }

      if (styles.contains('reset')) {
        count = 0;
      }

      //for Color changes if you click the button
      
      if ( count > 0) {
         value.style.color = "green";
      }

      if ( count < 0) {
         value.style.color = "red";
      }

      if ( count === 0) {
         value.style.color = "#222";
      }



      value.textContent = count;
    });
});

