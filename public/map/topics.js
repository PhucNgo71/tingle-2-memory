// The words by topic: color, name in each language, words.
const TOPICS=[
 ['animals','#7ccb57',{en:'Animals',vi:'Con vật',ko:'동물',ja:'どうぶつ'},'turtle pig starfish otter crab hornbill swan whale dolphin cockatoo octopus seahorse seagull tuna crow rabbit panda duck horse eagle fox dog rhino tiger peacock flamingo oryx shark cat giraffe elephant penguin ostrich monkey pelican salmon goose pigeon rooster deer clownfish crane gorilla lionfish owl ray shrimp swallow walrus'],
 ['food','#ff8f9f',{en:'Food',vi:'Đồ ăn',ko:'음식',ja:'たべもの'},'pho rice coconut durian sushi wasabi kimbap soup dumpling cabbage curry grape seaweed papaya potato corn sausage onion peanut taco avocado pumpkin mushroom pizza apple cheese tomato spaghetti basil cake garlic banana steak cucumber eggplant ham orange pineapple salad sandwich tamarind'],
 ['people','#c39bea',{en:'People',vi:'Con người',ko:'사람',ja:'ひと'},'singer delivery pilot police farmer dancer painter chef astronaut detective engineer student teacher'],
 ['body','#e79ab5',{en:'Body',vi:'Cơ thể',ko:'몸',ja:'からだ'},'leg eye heart'],
 ['clothes','#ffd34a',{en:'Clothes',vi:'Quần áo',ko:'옷',ja:'ふく'},'shoes hat jacket bracelet shorts glove skirt socks'],
 ['things','#5fb0d6',{en:'Things',vi:'Đồ vật',ko:'물건',ja:'もの'},'chair camera backpack teapot carpet lamp mirror table book umbrella candle lock window blanket teacup telephone'],
 ['places','#ffb14d',{en:'Places',vi:'Nơi chốn',ko:'장소',ja:'ばしょ'},'city farm cinema hotel museum bakery store stadium hospital'],
 ['nature','#6fc7c0',{en:'Nature',vi:'Thiên nhiên',ko:'자연',ja:'しぜん'},'lake sun sky beach volcano hill moon desert mountain river savanna forest island cave coral reef swamp waterfall'],
 ['space','#7d8be0',{en:'Space',vi:'Vũ trụ',ko:'우주',ja:'うちゅう'},''],
 ['colors','#ff9a62',{en:'Colors',vi:'Màu sắc',ko:'색깔',ja:'いろ'},'purple blue yellow green black pink red white'],
 ['numbers','#4fb8a8',{en:'Numbers',vi:'Số đếm',ko:'숫자',ja:'すうじ'},''],
 ['days','#ffb14d',{en:'Days',vi:'Ngày trong tuần',ko:'요일',ja:'ようび'},''],
 ['months','#c39bea',{en:'Months',vi:'Tháng',ko:'달',ja:'つき'},'']];
// The topics of the word cards in groups that a parent would look under: a picture, the name, the topics.
const TOPIC_GROUPS=[
 ['cat',{en:'Animals and nature',vi:'Con vật và thiên nhiên',ko:'동물과 자연',ja:'どうぶつと しぜん'},'animals young birds bugs sea dinosaurs nature flowers garden weather space'],
 ['sushi',{en:'Food',vi:'Ăn uống',ko:'음식',ja:'たべもの'},'food fruits vegetables snacks mealtime dining kitchen'],
 ['singer',{en:'People and clothes',vi:'Con người và quần áo',ko:'사람과 옷',ja:'ひとと ふく'},'people family careers body feelings health clothes accessories'],
 ['chair',{en:'At home',vi:'Ở nhà',ko:'집',ja:'いえ'},'athome things furniture appliances bathitems chores tools'],
 ['book',{en:'Learning',vi:'Học tập',ko:'배움',ja:'まなび'},'classroom schooltools numbers colors shapes days months positions describe opposites'],
 ['dancer',{en:'Play and move',vi:'Vui chơi và vận động',ko:'놀이와 움직임',ja:'あそびと うごき'},'toys sports instruments art party fun actions movement'],
 ['beach',{en:'Out and about',vi:'Đi chơi xa',ko:'나들이',ja:'おでかけ'},'places street transport travel camping seaside']
];
