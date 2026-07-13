document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.backgroundColor = "#f2f2f2";
document.body.style.margin = "20px";

let tieuDe = document.querySelector("h1");
tieuDe.style.textAlign = "center";
tieuDe.style.color = "red";

let sanPham = document.querySelectorAll("img");

sanPham.forEach(function(img){
    img.style.width = "250px";
    img.style.height = "200px";
    img.style.border = "2px solid black";
    img.style.borderRadius = "10px";
    img.style.margin = "10px";
    img.style.boxShadow = "5px 5px 10px gray";

    img.onmouseover = function(){
        img.style.transform = "scale(1.1)";
        img.style.transition = "0.3s";
    }

    img.onmouseout = function(){
        img.style.transform = "scale(1)";
    }
});

let tieuDeSP = document.querySelectorAll("h2");

tieuDeSP.forEach(function(h2){
    h2.style.color = "blue";
});

let gia = document.querySelectorAll("p");

gia.forEach(function(p){
    p.style.fontSize = "18px";
});