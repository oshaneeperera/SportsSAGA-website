window.addEventListener("load", () => {
    const colorItems = document.querySelectorAll('.colors');
    const sizeItems = document.querySelectorAll('.size');

    colorItems.forEach(item => {
        item.addEventListener('click', function() {
            const idSelected = this.id;
            document.body.style.background = idSelected;
          });
    });
  
    sizeItems.forEach(item => {
      item.addEventListener('click', function() {
        const sizeSelected = this.id;
        document.getElementById("htmlbody").style.fontSize=sizeSelected;
      });
    });
  });
