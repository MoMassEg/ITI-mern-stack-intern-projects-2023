import { ICard } from "./card.model";

export interface Iprepare{
    card?: ICard[];
    selectedCard_1?: ICard;
    selectedCard_2?: ICard;
    selectedIndex_1?: number;
    selectedIndex_2?: number;
    progress?: number;
    fullTrack?: HTMLAudioElement;
    flipAudio?: HTMLAudioElement;
    goodAudio?: HTMLAudioElement;
    failAudio?: HTMLAudioElement;
    gameOverAudio?: HTMLAudioElement;
    
}