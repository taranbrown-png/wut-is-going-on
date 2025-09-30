  
  const allImages = [
    "images/p1_harley.jpg",
    "images/p2_lewis.jpg",
    "images/p3_judy.jpg",
    "images/p4_hormone.png",
    "images/p5_ice.jpg",
    "images/p6_kirsten.jpg",
    "images/p7_madeline.jpg",
    "images/p8_beth.jpg",
    "images/p9_draco.jpg",
    "images/p10_snape.jpg",
    "images/p11_venom.jpg",
    "images/p12_nick.jpg",
    "images/p13_harry.jpg",
    "images/p14_flynn.jpg",
    "images/p15_wreck_it.jpg",
    "images/p16_han.jpg",
    "images/p17_candyman.jpg",
    "images/p18_felix.jpg",
    "images/p19_hottyhotty.jpg",
    "images/p20_ryan.jpg",
    "images/p21_dwayne.jpg",
    "images/p22_brother.jpg",
    "images/p23_rick.jpg",
    "images/p24_Seargeant_Calhoun.jpg"
  ];

  const img1 = document.getElementById("img1");
    const img2 = document.getElementById("img2");
    const imageContainer = document.getElementById("imageContainer");
    const endMessage = document.getElementById("endMessage");

  let currentIndex = 2;
  const maxClicks = 24; 
  let clicks = 2;  
  
  window.addEventListener("load", () => {
      setTimeout(() => {
        imageContainer.classList.add("show");
      }, 2000);
    });
//clickedimg = "images/p23_rick.jpg",
  function updateOther(clickedImg, otherImg) {
  if (clicks >= maxClicks || currentIndex >= allImages.length) {
    // First time you reach the end: show message + style it
    if (!endMessage.classList.contains("picky-message")) {
      endMessage.textContent = "One more...and that's the one...";
      endMessage.classList.add("picky-message");
    } else {
      // If clicked again after message, redirect to new page
      const winner = clickedImg.src;
      localStorage.setItem("finalimage", winner)
      window.location.href = "Wedding_page.html";  // <-- replace with your actual file
      
    }
    return;
  }

  otherImg.src = allImages[currentIndex];
  currentIndex++;
  clicks++;
}

  img1.addEventListener("click", () => updateOther(img1, img2));
  img2.addEventListener("click", () => updateOther(img2, img1));

 function playSound() {
  const sound = document.getElementById("winsound");
  sound.play().catch(err => {
    console.log("Autoplay blocked, waiting for user interaction:", err);
  });
}



