const MUSIC_VIDEO_ID = "https://open.spotify.com/embed/playlist/2F5WPgfhuJWjXcd2i1X0EX?utm_source=generator&si=f57b9c27340b4530";
const GRAPH_URL = "https://www.desmos.com/calculator/lfoubm29xc";

const NOTES = [
  {
    "when": "you miss me",
    "message": "i miss you more, baby. probably more than i know how to put into words. i wish i could be there with you right now, but until then, you can always send me a little message whenever you feel like it. even if it's just to tell me about your day or say nothing at all. i'll always love hearing from you."
  },
  {
    "when": "you're sad",
    "message": "it's okayyy, bebu. you don't have to pretend to be okay or force yourself to feel better right away. take your time, let yourself feel whatever you need to feel, and please don't be too hard on yourself. i wish i could hold you through it, but i hope you know that you don't have to go through everything alone. i'm always here to listen."
  },
  {
    "when": "you can't sleep",
    "message": " i hope you can give your mind a little rest tonight. whatever you've been thinking about can wait until tomorrow. take a deep breath, get yourself comfortable, and let yourself relax for a while. i hope you fall asleep feeling a little lighter, knowing that you're loved and that tomorrow is another chance to take things slowly."
  },
  {
    "when": "you're stressed",
    "message": "i know things can get overwhelming sometimes, especially when it feels like there's so much you need to do. but please remember that you don't have to figure everything out all at once. take things one at a time, okay? give yourself little breaks and don't forget to breathe. i'm proud of you for trying, even on the days when everything feels a little too much."
  },
  {
    "when": "you doubt yourself",
    "message": "i wish you could see yourself the way i see you,mahal ko. especially on the days when you start doubting what you're capable of. you've come so far, and i hope you don't forget all the little things you've overcome just to get here. you don't have to be perfect to be someone worth believing in. i believe in you, even when you find it difficult to believe in yourself."
  },
  {
    "when": "you're happy",
    "message": "seeing you happy makes me happy too, bebe bebe. i hope you let yourself enjoy every little bit of whatever is making today special. don't rush through it, okay? you deserve moments like these. and when you have the time, please tell me all about it. i want to hear every little detail, especially the ones you think aren't important."
  },
  {
    "when": "you're angry",
    "message": "i know there are days when everything just gets frustrating, and sometimes you just want someone to understand why you're upset. you don't have to dismiss what you're feeling or act like it doesn't matter. take a little time for yourself first, let things settle, and remember that you deserve to be heard and understood, too. please be gentle with yourself, okay?"
  },
  {
    "when": "you're lonely",
    "message": "i wish i could be beside you right now, even if it meant doing absolutely nothing together. i know there are moments when the distance feels a little heavier than usual, but i hope you never mistake being apart for being alone. you're always in my thoughts, and there's always someone who wants to hear from you. you can come to me whenever you want, even if you don't really have anything to say."
  },
  {
    "when": "you're tired",
    "message": "take a rest na, bebyyyy. you've done enough for today. you don't have to keep pushing yourself just because there's still something left to do. it's okay to put everything aside and take a break. you deserve to rest without feeling guilty about it. i hope you get to slow down, get comfortable, and have a little time just for yourself. you've been trying your best, and that's already something."
  },
  {
    "when": "you did something great",
    "message": "you did so so so so great, juju mahal! i'm so, so proud of you. i hope you know that you deserve to celebrate yourself, no matter how big or small this achievement might seem. i know you put effort into the things you do, and i hope you take a moment to appreciate yourself for it. if i were there, i'd probably be giving you the biggest hug right now. you did well, sweetheart."
  },
  {
    "when": "you feel unwell",
    "message": "haaaay bebe, i really wish i could be there to take care of you right now. please get some rest, drink plenty of water, and don't push yourself too much, okay? eat something if you can and let yourself take a break from everything else. i hope you feel better soon. and please don't hesitate to ask for help or let someone look after you. you deserve to be taken care of, too."
  },
  {
    "when": "you need courage",
    "message": "i know starting something new or facing something uncertain can be scary, but i hope you don't let that stop you from giving yourself a chance. you don't need to have everything figured out before you begin. just take that first little step, even if you're nervous. whatever happens, i'll always be proud of you for trying. i'll be cheering for you every step of the way."
  },
  {
    "when": "it's a new year",
    "message": "another year, another collection of little moments and memories. i hope you give yourself the chance to grow without feeling like you have to change everything about who you are. take your time, make mistakes, discover new things, and allow yourself to become whoever you want to be. i hope this year is kinder to you, and i hope you find more reasons to be proud of yourself. whatever this year brings, i'll be wishing for good things for you."
  },
  {
    "when": "it's raining",
    "message": "i hope you're somewhere warm and comfortable right now. maybe get yourself something warm to drink, play a song you like, and just enjoy the sound of the rain for a little while. you don't always have to be doing something or making the most out of every moment. sometimes it's enough to just sit back, breathe, and let yourself enjoy a quiet afternoon. i wish i could share one of those rainy days with you."
  },
  {
    "when": "you forget your worth",
    "message": "please don't ever think that your worth depends on how much you can do for other people or how much you can give. you don't have to constantly prove that you're deserving of love, care, and understanding. i love the person you are, not just the things you do. even on your quiet days, your difficult days, and the days when you don't feel like your best self, you are still someone worth loving. i hope you learn to see yourself with the same gentleness you give to the people you care about. you deserve that kind of love, too."
  }
];

const GIFTS = [
  {
    "page": "stars",
    "x": 86,
    "y": 200,
    "width": 668,
    "height": 850,
    "rotate": -6,
    "image": "images/stars.webp",
    "outline": "180,205 180,258 171,280 181,285 172,302 186,313 185,331 107,379 82,441 83,963 95,997 146,1036 231,1048 582,1052 665,1044 708,1026 741,995 757,946 757,442 728,377 697,351 653,332 652,313 670,301 669,289 657,284 671,280 664,207 440,196 253,196"
  },
  {
    "page": "graph",
    "x": 668,
    "y": 95,
    "width": 465,
    "height": 580,
    "rotate": -13,
    "image": "images/graph.webp",
    "outline": "1128,91 689,94 687,131 667,138 669,155 687,157 669,163 668,180 686,184 687,193 669,195 668,212 688,218 686,228 668,229 668,246 688,250 687,261 668,262 668,279 688,283 687,293 668,295 669,312 688,315 687,326 669,327 669,345 688,347 687,358 669,359 669,377 688,379 687,389 669,390 669,408 689,412 688,421 669,422 669,441 688,443 689,453 669,454 668,472 688,475 689,484 668,486 667,504 687,506 689,519 667,524 669,541 688,543 687,553 668,555 668,572 688,575 687,583 668,586 668,602 689,608 687,617 665,617 664,633 689,637 692,676 1135,674"
  },
  {
    "page": "flower",
    "x": 1035,
    "y": 85,
    "width": 580,
    "height": 730,
    "rotate": 16,
    "image": "images/flower.webp",
    "outline": "1094,129 1089,149 1108,176 1093,199 1090,230 1068,223 1042,267 1044,285 1069,282 1084,348 1062,336 1031,341 1031,354 1082,393 1072,461 1144,510 1175,558 1214,560 1265,593 1273,629 1258,656 1263,764 1282,812 1384,818 1381,767 1394,759 1411,716 1416,619 1431,604 1433,581 1416,569 1370,561 1523,525 1524,512 1483,518 1566,442 1567,423 1581,416 1581,395 1598,392 1591,368 1618,339 1618,324 1566,313 1575,259 1536,228 1555,222 1556,185 1532,188 1523,177 1529,124 1512,113 1475,109 1449,95 1442,118 1424,126 1402,163 1339,175 1321,171 1331,150 1312,145 1313,131 1326,125 1328,109 1302,81 1280,81 1275,107 1260,111 1275,125 1271,142 1281,150 1241,158 1231,174 1190,172 1153,141"
  },
  {
    "page": "music",
    "x": 638,
    "y": 545,
    "width": 424,
    "height": 510,
    "rotate": 13,
    "image": "images/music.webp",
    "outline": "660,544 641,559 634,596 634,1016 638,1035 662,1058 888,1052 905,1032 912,997 950,973 1002,910 1032,907 1057,884 1065,863 1060,820 1018,774 968,735 945,735 934,759 921,748 923,724 909,713 911,606 904,566 891,549 864,541"
  },
  {
    "page": "letter",
    "x": 986,
    "y": 460,
    "width": 489,
    "height": 610,
    "rotate": -5,
    "image": "images/letter.webp",
    "outline": "1122,475 1098,494 1076,524 1053,594 1054,670 1086,716 1013,758 995,780 982,816 982,850 997,859 997,867 1048,852 1056,858 1059,963 1048,1022 1060,1064 1085,1073 1181,1048 1198,1031 1264,1032 1335,1055 1421,1058 1428,995 1403,853 1478,867 1478,857 1467,847 1474,812 1465,783 1441,755 1370,715 1389,641 1386,583 1371,534 1325,487 1231,458 1194,456"
  }
];

const STARS = [
  {
    "name": "baby blue",
    "color": "#a9e0fa",
    "image": "images/star-baby-blue.webp",
    "outline": "100.0% 31.6%,68.4% 24.3%,52.9% 1.5%,45.6% 1.5%,29.4% 17.6%,-0.7% 30.1%,-0.7% 38.2%,13.2% 61.0%,14.7% 95.6%,25.0% 97.1%,50.7% 87.5%,81.6% 90.4%,80.9% 66.2%,100.0% 39.7%"
  },
  {
    "name": "blue",
    "color": "#85bdf7",
    "image": "images/star-blue.webp",
    "outline": "-0.7% 23.5%,-0.7% 33.8%,11.8% 51.5%,3.7% 89.0%,37.5% 83.8%,58.8% 99.3%,71.3% 101.5%,79.4% 72.1%,100.0% 50.7%,100.0% 41.2%,75.0% 25.0%,61.8% -2.9%,50.7% -1.5%,33.8% 20.6%"
  },
  {
    "name": "dark blue",
    "color": "#0a7db8",
    "image": "images/star-dark-blue.webp",
    "outline": "0.7% 23.5%,-0.7% 33.1%,16.2% 56.6%,6.6% 89.0%,44.1% 84.6%,67.6% 101.5%,77.2% 102.2%,81.6% 66.2%,97.1% 53.7%,99.3% 37.5%,75.0% 31.6%,62.5% 14.0%,58.1% -2.9%,50.0% -2.2%,28.7% 24.3%"
  },
  {
    "name": "glitter",
    "color": "#c5ccea",
    "image": "images/star-glitter.webp",
    "outline": "-0.7% 31.6%,-0.7% 39.7%,15.4% 62.5%,16.2% 92.6%,32.4% 93.4%,50.7% 88.2%,69.1% 98.5%,80.1% 97.8%,82.4% 68.4%,100.0% 46.3%,100.0% 38.2%,73.5% 24.3%,55.9% 0.0%,46.3% 0.0%,31.6% 20.6%"
  },
  {
    "name": "light blue",
    "color": "#d6eef2",
    "image": "images/star-light-blue.webp",
    "outline": "0.0% 19.9%,-0.7% 31.6%,8.1% 51.5%,2.2% 75.0%,3.7% 89.0%,21.3% 91.9%,39.0% 87.5%,61.8% 100.7%,71.3% 100.7%,75.0% 71.3%,96.3% 55.9%,100.0% 41.2%,74.3% 25.0%,65.4% 1.5%,51.5% -1.5%,30.9% 15.4%"
  },
  {
    "name": "striped blue",
    "color": "#e8f0fa",
    "image": "images/star-striped-blue.webp",
    "outline": "-0.7% 35.3%,0.7% 46.3%,18.4% 61.8%,22.1% 97.8%,31.6% 97.8%,55.9% 83.8%,73.5% 93.4%,86.0% 94.1%,85.3% 57.4%,99.3% 39.7%,99.3% 27.2%,73.5% 25.0%,55.1% 1.5%,45.6% 0.7%,27.2% 25.0%"
  },
  {
    "name": "white",
    "color": "#fbfbf7",
    "image": "images/star-white.webp",
    "outline": "5.1% 29.4%,5.1% 37.5%,21.3% 57.4%,17.6% 91.2%,48.5% 86.8%,69.9% 94.9%,79.4% 93.4%,80.9% 66.9%,99.3% 47.8%,98.5% 36.8%,74.3% 31.6%,58.1% 3.7%,50.0% 3.7%,34.6% 25.0%"
  },
  {
    "name": "yellow",
    "color": "#ffd95c",
    "image": "images/star-yellow.webp",
    "outline": "-0.7% 27.2%,0.0% 36.0%,16.2% 58.8%,14.7% 97.1%,45.6% 83.8%,67.6% 97.8%,77.2% 98.5%,77.2% 66.2%,99.3% 41.9%,99.3% 32.4%,64.7% 27.9%,52.2% 0.0%,41.2% 2.9%,35.3% 24.3%"
  }
];
