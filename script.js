let galleryImages = document.querySelectorAll(".gallery img");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightboxImg");
let index = 0;

galleryImages.forEach((img,i)=>{
 img.addEventListener("click",()=>{
  index=i;
  showImage();
 });
});

function showImage(){
 lightbox.style.display="flex";
 lightboxImg.src = galleryImages[index].src;
}

function closeLightbox(){
 lightbox.style.display="none";
}

function nextImage(){
 index = (index + 1) % galleryImages.length;
 showImage();
}

function prevImage(){
 index = (index - 1 + galleryImages.length) % galleryImages.length;
 showImage();
}

/* Filter Function */
function filterGallery(category){
 galleryImages.forEach(img=>{
  img.style.display = category==="all" || img.classList.contains(category)
   ? "block" : "none";
 });
}

