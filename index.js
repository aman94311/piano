let aud1 = new Audio('music/28.mp3');    
let aud2 = new Audio('music/29.mp3');  
let aud3 = new Audio('music/30.mp3');  
let aud4 = new Audio('music/31.mp3');  
let aud5 = new Audio('music/32.mp3');  
let aud6 = new Audio('music/33.mp3');  
let aud7 = new Audio('music/34.mp3');  
let aud8 = new Audio('music/35.mp3');  
let aud9 = new Audio('music/36.mp3');  
let aud10 = new Audio('music/38.mp3');    
let aud11 = new Audio('music/39.mp3');    
let aud12 = new Audio('music/40.mp3');  
let aud13 = new Audio('music/41.mp3');  
let aud14 = new Audio('music/42.mp3');  
let aud15 = new Audio('music/43.mp3');  
let aud16 = new Audio('music/44.mp3');  
let aud17 = new Audio('music/45.mp3');  
let aud18 = new Audio('music/46.mp3');  
let aud19 = new Audio('music/47.mp3');  
let aud20 = new Audio('music/48.mp3');   
let aud21 = new Audio('music/49.mp3');  
let aud22 = new Audio('music/50.mp3');  
let aud23 = new Audio('music/51.mp3');  
let aud24 = new Audio('music/52.mp3');  
let aud25 = new Audio('music/53.mp3');  
let aud26 = new Audio('music/54.mp3');        
document.addEventListener('keydown', function(dets) {
    if (dets.code == "KeyA") {   
        aud1.currentTime = 0;       
        aud1.play();                         
    }
    if (dets.code == "KeyB") {    
        aud2.currentTime = 0;      
        aud2.play();                         
    }
    if (dets.code == "KeyC") { 
        aud3.currentTime = 0;         
        aud3.play();                         
    }
    if (dets.code == "KeyD") {  
        aud4.currentTime = 0;        
        aud4.play();                         
    }
    if (dets.code == "KeyE") {   
        aud5.currentTime = 0;       
        aud5.play();                         
    }
    if (dets.code == "KeyF") {    
        aud6.currentTime = 0;      
        aud6.play();                         
    }
    if (dets.code == "KeyG") {   
        aud7.currentTime = 0;       
        aud7.play();                         
    }
    if (dets.code == "KeyH") {
        aud8.currentTime = 0;          
        aud8.play();                         
    }
    if (dets.code == "KeyI") {   
        aud9.currentTime = 0;       
        aud9.play();                         
    }
    if (dets.code == "KeyJ") {  
        aud10.currentTime = 0;        
        aud10.play();                         
    }
    if (dets.code == "KeyK") {    
        aud11.currentTime = 0;      
        aud11.play();                         
    }
    if (dets.code == "KeyL") {   
        aud12.currentTime = 0;       
        aud12.play();                         
    }
    if (dets.code == "KeyM") { 
        aud13.currentTime = 0;         
        aud13.play();                         
    }
    if (dets.code == "KeyN") { 
        aud14.currentTime = 0;         
        aud14.play();                         
    }
    if (dets.code == "KeyO") {  
        aud15.currentTime = 0;        
        aud15.play();                         
    }
    if (dets.code == "KeyP") {  
        aud16.currentTime = 0;        
        aud16.play();                         
    }
    if (dets.code == "KeyQ") { 
        aud17.currentTime = 0;         
        aud17.play();                         
    }
    if (dets.code == "KeyR") { 
        aud18.currentTime = 0;         
        aud18.play();                         
    }
    if (dets.code == "KeyS") {      
        aud19.currentTime = 0;    
        aud19.play();                         
    }
    if (dets.code == "KeyT") { 
        aud20.currentTime = 0;         
        aud20.play();                         
    }
    if (dets.code == "KeyU") { 
        aud21.currentTime = 0;         
        aud21.play();                         
    }
    if (dets.code == "KeyV") {   
        aud22.currentTime = 0;       
        aud22.play();                         
    }
    if (dets.code == "KeyW") {   
        aud23.currentTime = 0;       
        aud23.play();                         
    }
    if (dets.code == "KeyX") {  
        aud24.currentTime = 0;        
        aud24.play();                         
    }
    if (dets.code == "KeyY") {  
        aud25.currentTime = 0;        
        aud25.play();                         
    }
    if (dets.code == "KeyZ") { 
        aud26.currentTime = 0;         
        aud26.play();                         
    }
})
// Button click ke liye event listener
document.querySelectorAll('.key').forEach((btn, i) => {
  btn.addEventListener('click', () => {
    // har button ka index uske audio se match karega
    let audios = [
      aud1,aud2,aud3,aud4,aud5,aud6,aud7,aud8,aud9,aud10,
      aud11,aud12,aud13,aud14,aud15,aud16,aud17,aud18,aud19,aud20,
      aud21,aud22,aud23,aud24,aud25,aud26
    ];
    audios[i].currentTime = 0; // reset
    audios[i].play();          // play
  });
});
//          AI Y DIYA H ISME DETAIL M PDHNA H
// 1. Sab audio files ek array me daal do
// let sounds = [
//   'music/28.mp3','music/29.mp3','music/30.mp3','music/31.mp3',
//   'music/32.mp3','music/33.mp3','music/34.mp3','music/35.mp3',
//   'music/36.mp3','music/38.mp3','music/39.mp3','music/40.mp3',
//   'music/41.mp3','music/42.mp3','music/43.mp3','music/44.mp3',
//   'music/45.mp3','music/46.mp3','music/47.mp3','music/48.mp3',
//   'music/49.mp3','music/50.mp3','music/51.mp3','music/52.mp3',
//   'music/53.mp3','music/54.mp3'
// ];

// // 2. Har ek audio object banalo
// let audios = sounds.map(src => new Audio(src));

// // 3. Key codes ko index se map karo
// let keyMap = {
//   KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3, KeyE: 4, KeyF: 5,
//   KeyG: 6, KeyH: 7, KeyI: 8, KeyJ: 9, KeyK: 10, KeyL: 11,
//   KeyM: 12, KeyN: 13, KeyO: 14, KeyP: 15, KeyQ: 16, KeyR: 17,
//   KeyS: 18, KeyT: 19, KeyU: 20, KeyV: 21, KeyW: 22, KeyX: 23,
//   KeyY: 24, KeyZ: 25
// };

// // 4. Event listener
// document.addEventListener('keydown', function(e) {
//   let index = keyMap[e.code];   // pressed key ka index nikal lo
//   if (index !== undefined) {
//     audios[index].currentTime = 0; // rewind for instant replay
//     audios[index].play();          // play the mapped sound
//   }
// });

