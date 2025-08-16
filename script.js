// let currentIndex = 0;
// const  slides = document.querySelector('.slide');

// function showSlide(){
//     // slides.forEach((slide, i) => {
//     //     slide.classList.remove('active');
//     //     if (i === index)
//     //     {
//     //         slide.classList.add('active');
//     //     }
//     // });
//     var image = new Image()
// }

// function nextSlide()
// {
//     currentIndex++ ;
//     showSlide(currentIndex);
// }

// function prevSlide() {
//     currentIndex--;
//     showSlide(currentIndex);
// }


// function MoveLeft()
// {
//     const a = document.querySelector(".carousel-container-div");
    
//     //a.ScrollBy({left: -350, behaviour: 'smooth'});
//     a.scrollBy(300, 0,)
// }

// function MoveRight()
// {
//     const b = document.querySelector(".carousel-container-div")
//     b.scrollBy(-300, 0)
//     //b.ScrollBy({left: 300, behaviour: 'smooth'});
// }




// let span = document.getElementById('span');
// let product = document.getElementsByClassName('carousel-product');
// let product_page = Math.ceil(product.length/4);
// let l = 0;
// let movePer = 25.34; 
// let maxMove = 203;


// // Mobile View
// let mobile_view = window.matchMedia("(max-width: 768px)");
// if(mobile_view.matches)
// {
//     movePer = 50.36;
//     maxMove = 504;
// }

// let right_mover = () =>  {
//     l = l + movePer;
//     if(product === 1) {l = 0}
//     for(const i of product)
//     {
//         if(l > maxMove) {l = l - movePer;}
//         i.style.left = '-' + l + '%';
//     }
// }

// let left_mover = () =>{
//     l = l - movePer;
//     if(l<=0) {l=0;}
//     for(const i of product)
//     {
//         if(product_page > 1)
//         i.style.left = '-' + l + '%';
//     }
// }

// span[1].onclick = ()=>{right_mover();}
// span[0].onclick = ()=>{left_mover();}




// let span = document.getElementsByTagName('span');
// let product = document.getElementsByClassName('product');
// let product_page = Math.ceil(product.length / 4);
// let l = 0;
// let movePer = 25.34;
// let maxMove = 203;

// // Mobile View
// let mobile_view = window.matchMedia("(max-width: 768px)");
// if (mobile_view.matches) {
//     movePer = 50.36;
//     maxMove = 504;
// }

// let right_mover = () => {
//     l = l + movePer;
//     if (l > maxMove) {
//         l = maxMove;
//     }
//     for (const i of product) {
//         i.style.left = '-' + l + '%';
//     }
// }

// let left_mover = () => {
//     l = l - movePer;
//     if (l < 0) {
//         l = 0;
//     }
//     for (const i of product) {
//         i.style.left = '-' + l + '%';
//     }
// }

// // Event listeners
// span[1].onclick = () => { right_mover(); }
// span[0].onclick = () => { left_mover(); }


    // var imgArray = new Array(8);
    // var index = 0;

    // function cycle()
    // {
    //   document.banner.src = imgArray[index].src;
    //   index++;
    //   if(index > 7)
    // {
    //   index = 0;
    // }
    // setTimeout("cycle()", 2000)
    // return;
    // }

    // function startup()
    // {
    //   imgArray[0] = new Image
    //   imgArray[0].src = "zzz.jpg"
    //   imgArray[1] = new Image
    //   imgArray[1].src = "pikky9.jpg"
    //   imgArray[2] = new Image
    //   imgArray[2].src = "video.mp4"
    //   imgArray[3] = new Image
    //   imgArray[3].src = "pikky3.jpeg"
    //   imgArray[4] = new Image
    //   imgArray[4].src = "pikky5.jpg"
    //   imgArray[5] = new Image
    //   imgArray[5].src = "pikky6.webp"
    //   imgArray[6] = new Image
    //   imgArray[6].src = "pikky7.jpg"
    //   imgArray[7] = new Image
    //   imgArray[7].src = "pikky8.webp"
    //   cycle();
    //   return;
    // }



    //        $(document).ready(function()
    //         {
    //             $("#set").click(function()
    //             {
    //                 $("#mobile-div").toggle(500);
    //             })
    //                 })
    //     &#10084


        function toggleLike(btn)
        {
            const icon = btn.querySelector('i');
            if(btn.classList.contains('liked'))
            {
                btn.classList.remove('liked');

                icon.classList.remove('&#10084');
                icon.classList.add('&#9825');
            }else
            {
                btn.classList.add('liked');
                icon.classList.remove('&#9825');
                icon.classList.add('&#10084');
            }
        }





let spans = document.querySelectorAll('.span'); // Assuming buttons have class="span"
let products = document.getElementsByClassName('carousel-product');
let product_page = Math.ceil(products.length / 4);
let l = 0;
let movePer = 25.34; 
let maxMove = 203;

// Mobile View
let mobile_view = window.matchMedia("(max-width: 768px)");
if (mobile_view.matches) {
    movePer = 50.36;
    maxMove = 504;
}

let right_mover = () => {
    l = l + movePer;
    if (products.length === 1) l = 0;
    if (l > maxMove) l = maxMove;
    for (let i = 0; i < products.length; i++) {
        products[i].style.left = '-' + l + '%';
    }
}

let left_mover = () => {
    l = l - movePer;
    if (l < 0) l = 0;
    for (let i = 0; i < products.length; i++) {
        products[i].style.left = '-' + l + '%';
    }
}

// Assuming there are at least two span buttons
if (spans.length >= 2) {
    spans[1].addEventListener('click', right_mover);
    spans[0].addEventListener('click', left_mover);
}


// The like and unlike button
 function toggleLike(btn)
        {
            const icon = btn.querySelector('i');
            if(btn.classList.contains('liked'))
            {
                btn.classList.remove('liked');

                icon.classList.remove('bi-heart-fill');
                icon.classList.add('bi-heart');
            }else
            {
                btn.classList.add('liked');
                icon.classList.remove('bi-heart');
                icon.classList.add('bi-heart-fill');
            }
        }



         function showSidebar()
        {
            const sidebar = document.querySelector('.sidebar')
            sidebar.style.display = 'flex'
        }

        function hideSidebar()
        {
             const sidebar = document.querySelector('.sidebar')
            sidebar.style.display = 'none'
        }
