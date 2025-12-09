import image from '../assets/img11.jpg'

const SLIDE_WIDTH = 1080;
const SLIDE_HEIGHT = 1358;
const slides = 5;

const fallTemplate = {
    slides,
    width: slides*SLIDE_WIDTH,
    height: SLIDE_HEIGHT,
    layers: [
        //bg image
        //slide1
        {
            type: 'image',
            id: 'bg-1',
            src: image,
            x:0,
            y:0,
            width: 1080,
            height: 1358,
            z:0
        },
        //slide2
        {
            type: 'image',
            id: 'bg-2',
            src: image,
            x:1080, //change this if you want bleeds/overlapd
            y:0,
            width: 1080,
            height: 1358,
            z:0
        },
        //slide3
        {
            type: 'image',
            id: 'bg-3',
            src: image,
            x:2160,
            y:0,
            width: 1080,
            height: 1358,
            z:0
        },
        //slide4
        {
            type: 'image',
            id: 'bg-4',
            src: image,
            x:3240,
            y:0,
            width: 1080,
            height: 1358,
            z:0
        },
        //slide5
        {
            type: 'image',
            id: 'bg-5',
            src: image,
            x:4320,
            y:0,
            width: 1080,
            height: 1358,
            z:0
        },

        //Frames
        {
            type: "frame",
            id: "frame-1",
            x: 200,
            y: 220,
            width:360,
            height: 420,
            rotation: -6,
            z:10,
            frameSrc: image
        },
        {
            type: "frame",
            id: "frame-2",
            x: 1280,
            y: 320,
            width:420,
            height: 520,
            rotation: 4,
            z:11,
            frameSrc: image
        },
        
        //Stickers
        {
            type: 'image',
            id: 'leaf-1',
            // src: '/assets/leaf.png',
            src: image,
            x: 1030,
            y: 80,
            width: 220,
            height: 220,
            rotation: -12,
            z: 20
        },

        // Text
        {
            type: 'text',
            id: 'title',
            text: 'cozy fall',
            x: 940,
            y: 1240,
            fontSize: 56,
            fontFamily: 'serif',
            color: '#FCF8F7',
            z: 30
        }

    ]
}

export default fallTemplate;