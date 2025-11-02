//import
import { ICard } from "./models/card.model";
import { Iprepare } from "./models/prepare.model";
//variables
const prepare: Iprepare={};
prepare.card=[];
prepare.progress=0;
prepare.fullTrack = new Audio('.assets/ad.mp3');
prepare.flipAudio = new Audio('.assets/ad.mp3');
prepare.goodAudio = new Audio('.assets/ad.mp3');
prepare.failAudio = new Audio('.assets/ad.mp3');
prepare.gameOverAudio = new Audio('.assets/ad.mp3');
prepare.fullTrack.loop =true;

const numberOfCards = 20;
const tempNumbers = [];
let cardHtmlcontent = '';

// functions
const getRandomInt = (min, max) => {
    let result: number;
    let exists = true;
    min = Math.ceil(min);
    max = Math.floor(max);
    while (exists) {
        result = Math.floor(Math.random() * (max - min + 1) + min);
        if (!tempNumbers.find(no => no === result.toString())) {
            exists = false;
            tempNumbers.push(result.toString());
        }
    }
    return result;
}

const toggleFlip =(index) =>{
    prepare.fullTrack.play();
    const card =prepare.card[index];
    if(!card.flip && card.clickable){
        filp(card,index);
        seclectCard(card,index);
    }
}

const filp = (card: ICard,index: number)=>{
    prepare.failAudio.play();
    if(card){
        card.flip = card.flip === ''? 'flip':'';
        document.getElementById(`caed-flip-${index}`).classList.value =card.flip; 
    }
}

const seclectCard = (card: ICard, index:number)=>{
    if(!prepare.selectedCard_1){
        prepare.selectedCard_1=card;
        prepare.selectedIndex_1=index;
    }else if(!prepare.selectedCard_2){
        prepare.selectedCard_2= card;
        prepare.selectedIndex_2= index;
    }
    if(prepare.selectedCard_1 && prepare.selectedCard_2){
        if(prepare.selectedCard_1.src==prepare.selectedCard_2.src){
            prepare.selectedCard_1.clickable=false;
            prepare.selectedCard_2.clickable=false;
            prepare.selectedCard_1=null;
            prepare.selectedCard_2=null;
            stopAudio(prepare.failAudio);
            stopAudio(prepare.goodAudio);
            changeProgress();
            checkFinish();
        }else{
            setTimeout(()=>{
                filp(prepare.selectedCard_1,prepare.selectedIndex_1);
                filp(prepare.selectedCard_2,prepare.selectedIndex_2);
                prepare.selectedCard_1=null;
                prepare.selectedCard_2=null;
            },1000);
        }
    }
}

const changeProgress=()=>{
    const progress = prepare.card.filter(card=>!card.clickable).length / numberOfCards*100;
    const progressElement = document.getElementById('progress');
    progressElement.style.width=`${progress}%`;
    progressElement.innerText=`${progress}%`;

}

const checkFinish= ()=>{
    if(prepare.card.filter(card => !card.clickable).length ===numberOfCards){
        stopAudio(prepare.fullTrack);
        stopAudio(prepare.failAudio);
        stopAudio(prepare.goodAudio);
    }
    
}

const stopAudio=(audio: HTMLAudioElement)=>{

}


//game logic

for(let index=0;index<numberOfCards/2;index++){
    prepare.card.push({
        id: getRandomInt(0,numberOfCards),
        src:`./assets/${index}.jpeg`,
        flip:'',
        clickable: true,
        index
    });
    prepare.card.push({
        id:getRandomInt(0,numberOfCards),
        src: `./assets/${index}.jpeg`,
        flip:'',
        clickable:true,
        index
    });

    prepare.card.sort((a,b)=>a.id>b.id?1:-1);

    prepare.card.forEach((item,index)=>{
        cardHtmlcontent +=`
        <span class="col-sm-3 col-lg-2">
            <!-- Card Flip -->
            <div onclick="toggleFlip(${index})" class="card-flip">
                 <div id="card-flip-${index}">
                    <div class="front">
                        <!-- front content -->
                        <div class="card">
                            <img class="card-image" src="./assets/back.png" alt="loading...">
                            <span class="card-content">${index+1}</span>
                        </div>     
                    </div>
                    <div class="back">
                        <!-- back content -->
                        <div class="card">
                            <img src="./assets/${item.index}.jpeg alt="Image [100%180]" 
                            style="height: 120px; width:100%; display:block;">
                        </div>
                    </div>
                </div>
            </div>
        </span>

        `;
    });
    document.getElementById('cards').innerHTML = cardHtmlcontent;
}