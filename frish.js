let x = document.querySelector("u");
setTimeout(function(){
    x.style.color = "#f52a06f4";
},2000);

let y = document.getElementById("name1");
setTimeout(function(){
    y.style.color = "green";
},3000);

let z = document.getElementById("email1");
setTimeout(function(){
    z.style.color = "green";
},4000);

let d = document.getElementById("phone1");
setTimeout(function(){
    d.style.color = "green";
},5000);

let p = document.getElementById("password1");
setTimeout(function(){
    p.style.color = "green";
},6000);

let r = document.getElementById("college1");
setTimeout(function(){
    r.style.color = "green";
},7000);

let t = document.getElementById("skills1");
setTimeout(function(){
    t.style.color = "green";
},8000);

let f = document.getElementById("resume1");
setTimeout(function(){
    f.style.color = "green";
},9000);

let b = document.getElementById("name");
b.addEventListener("mouseenter",function(){
    b.style.color = "red";
});

b.addEventListener("mouseleave",function(){
    b.style.color = "black"
});

let w = document.getElementById("email");
w.addEventListener("click",function(){
    b.style.color = "black";
});

let h = document.getElementById("Phone");
h.addEventListener("click",function(){
    w.style.color = "red"
});

let q = document.getElementById("password");
q.addEventListener("click",function(){
    w.style.color = "black";
    h.style.color = "red";
});

let a = document.getElementById("College");
a.addEventListener("click",function(){
    q.style.color = "red";
    h.style.color = "black";
});

let o = document.getElementById("Skills");
o.addEventListener("click",function(){
    q.style.color = "black";
    a.style.color = "red";
});

o.addEventListener("mouseenter",function(){
o.style.color = "red";
a.style.color = "black";
});

o.addEventListener("mouseleave",function(){
    o.style.color = "black";
});

let g = document.getElementById("Skills");
g.addEventListener("click",function(){
});

