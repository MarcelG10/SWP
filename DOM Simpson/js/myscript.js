var figuren = ["apu","barney","bart","charles","glancy","grandpa","hibbert","homer","krusty","marge"];
var imageMap = {
    apu: "apu_1.png",
    barney: "barney_2.png",
    bart: "bart_3.png",
    charles: "charles_4.png",
    glancy: "glancy_5.png",
    hibbert: "hibbert_6.png",
    grandpa: "grandpa_7.png",
    homer: "homer_8.png",
    krusty: "krusty_9.png",
    marge: "marge_10.png"
};
 
function changePics() {
    var rowOne = document.getElementById("rowone");
    var rowTwo = document.getElementById("rowtwo");
    rowOne.style.backgroundColor = "orange";
    rowTwo.style.backgroundColor = "blue";
 
    var places = document.getElementsByClassName("place");
    var imgIndex = 0;
 
    for (var i = 0; i < places.length; i++) {
        var place = places[i];
        
        if (!place.id) {
            place.classList.add("yellowbg");
            
            var img = place.querySelector("img");
            if (img && imgIndex < figuren.length) {
                var name = figuren[imgIndex];
                img.src = "../Img/" + imageMap[name];
                img.alt = name;
                img.title = name;
                img.dataset.figure = name;
                img.style.cursor = "pointer";
                img.onclick = toggleImages;
                imgIndex++;
            }
        }
    }
 
    for (var j = 0; j < figuren.length; j++) {
        var nameDiv = document.getElementById("name" + (j + 1));
        if (nameDiv) {
            nameDiv.textContent = figuren[j];
        }
    }
}
 
function toggleImages(event) {
    var images = document.querySelectorAll("#rowone img, #rowtwo img");
    
    var allesSichtbar = true;
    for (var i = 0; i < images.length; i++) {
        if (images[i].style.display === "none") {
            allesSichtbar = false;
            break;
        }
    }
    
    for (var i = 0; i < images.length; i++) {
        if (allesSichtbar && images[i] !== event.target) {
            images[i].style.display = "none";
        } else {
            images[i].style.display = "";
        }
    }
}