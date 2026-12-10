(() => {
  "use strict";

  const songs = [
    { title: "ఆశ్చర్యకరుడు ఆలోచనకర్త", href: "songs/worship songs/acharyakarudu alochana kartha .html", category: "worship", aliases: ["Acharyakarudu Alochana Kartha", "Acharyakarudu Alochanakartha"] },
    { title: "ఈ స్థితిలో ఉన్నానంటే", href: "songs/praise songs/e sthithilo unnanante.html", category: "praise", aliases: ["E Sthithilo Unnanante", "E Sthilo Unnanante"] },
    { title: "ఎంత ప్రేమమూర్తివి యేసయ్య", href: "songs/worship songs/entha prema murhtivi .html", category: "worship", aliases: ["Entha Prema Murthivi", "Entha Prema Murthivi Yessaya"] },
    { title: "కన్న తండ్రి ఆదరించినట్లుగా", href: "songs/worship songs/kannathandri.html", category: "worship", aliases: ["Kanna Thandri", "Kanna Thandri Adharinchinatuga"] },
    { title: "కనులు మూసిన కనులు", href: "songs/worship songs/kannulu musina.html", category: "worship", aliases: ["Kannulu Musina", "Kanulu Musina Kanulu Therichina", "కనులు మూసిన కనులు తెరిచినా"] },
    { title: "నా కొండ కోట", href: "songs/praise songs/konda kota neeve.html", category: "praise", aliases: ["Konda Kota Neeve", "నా కొండ కోట నీవే"] },
    { title: "మౌనముగా ఉండకే ఓ", href: "songs/funeral songs/mounamuga undake manasa.html", category: "funeral", aliases: ["Mounamuga Undake Manasa", "మౌనముగా ఉండకే ఓ మనసా"] },
    { title: "నేడో రేపో నా", href: "songs/praise songs/nedorepona.html", category: "praise", aliases: ["Nedorepona", "NedoRepo Na Priyudesu", "నేడో రేపో నా ప్రియుడేసు"] },
    { title: "నీ వాక్యమే నన్ను", href: "songs/praise songs/nee vakyamenanu.html", category: "praise", aliases: ["Nee Vakyamenanu", "Nee Vakyame Nanu Brathikinchennu", "నీ వాక్యమే నన్ను బ్రతికించెను"] },
    { title: "నిషేదించబడినది రాయి", href: "songs/praise songs/neshedinchabadinadhi.html", category: "praise", aliases: ["Neshedinchabadinadhi", "Nishedhinchabadinadhi Rayii"] },
    { title: "ప్రభు దయాళుడు", href: "songs/praise songs/prabhu dhayaludu.html", category: "praise", aliases: ["Prabhu Dhayaludu"] },
    { title: "స్తోత్రము స్తుతి చెల్లింతుము", href: "songs/praise songs/shothramu suthi chelinthunu.html", category: "praise", aliases: ["Shothramu Suthi Chelinthunu", "Sthothramu Suthi Chelinthunu"] },
    { title: "స్తుతియింతు నీ నామము", href: "songs/praise songs/sthuthiyinthu nee namamu.html", category: "praise", aliases: ["Sthuthiyinthu Nee Namamu"] },
    { title: "యేసయ్య మాట జీవపు", href: "songs/worship songs/yessaya mata jevapu uta.html", category: "worship", aliases: ["Yessaya Mata Jeevapu Uta", "Yessaya Mata Jeevapu Oota", "యేసయ్య మాట జీవపు ఊట"] },
    { title: "యేసు మనయందు మనమే", href: "songs/worship songs/yesu mayandhu manamesu.html", category: "worship", aliases: ["Yesu Mayandhu Manamesu", "Yesu Manayandhu Manamesu Nandhu", "యేసు మనయందు మనమే యేసు నందు"] },
    { title: "యేసులోనే ఉన్నది నిత్యజీవము", href: "songs/worship songs/yesuloney unadhi nithya.html", category: "worship", aliases: ["Yesuloney Unadhi Nithya"] },
    { title: "షారోను పొలములో పూసిన", href: "songs/worship songs/sharonu polamulo pusina.html", category: "worship", aliases: ["Sharonu Polamulo Pusina"] },
    { title: "కళ్యాణ రాగాల సందడిలో", href: "songs/wedding songs/kalyana ragala.html", category: "wedding", aliases: ["Kalyana Ragala", "Kalyana Ragala Sandhadilo"] },
    { title: "కళ్యాణం కమనీయం", href: "songs/wedding songs/kalyanam kamaniyam.html", category: "wedding", aliases: ["Kalyanam Kamaniyam"] },
    { title: "మధురం ఈ శుభ", href: "songs/wedding songs/madhuram e shubha.html", category: "wedding", aliases: ["Madhuram E Shubha", "Madhuram E Shubha Samayam", "మధురం ఈ శుభ సమయం"] },
    { title: "మంగళమే యేసునకు", href: "songs/wedding songs/mangalame yesunaku.html", category: "wedding", aliases: ["Mangalame Yesunaku"] },
    { title: "నా భాగస్వామిని", href: "songs/wedding songs/Na bagaswamini.html", category: "wedding", aliases: ["Na Bagaswamini"] },
    { title: "నా ప్రియుడా నా", href: "songs/wedding songs/na priyuda na priya.html", category: "wedding", aliases: ["Na Priyuda Na Priya", "Na Priyuda Na Priy Yesu", "నా ప్రియుడా నా ప్రియ యేసు"] },
    { title: "నూతన యెరూషలేము", href: "songs/wedding songs/nuthana yerushalemu .html", category: "wedding", aliases: ["Nuthana Yerushalemu"] },
    { title: "సృష్టి కర్తా యేసు", href: "songs/wedding songs/sruti kartha.html", category: "wedding", aliases: ["Sruti Kartha", "Sruti Kartha Yesu", "సృష్టి కర్తా యేసు దేవా"] },
    { title: "వివాహమన్నది పవిత్రమైనది", href: "songs/wedding songs/vivahamanadhi.html", category: "wedding", aliases: ["Vivahamanadhi", "Vivahamannadhi Pavithramainadhi"] },
    { title: "కళ్యాణమే వైభోగమే", href: "songs/wedding songs/kalyaname vybhogame.html", category: "wedding", aliases: ["Kalyaname Vybhogame"] },
    { title: "ఇది దేవుని నిర్ణయము", href: "songs/wedding songs/edhi devuni nirnayamu.html", category: "wedding", aliases: ["Edhi Devuni Nirnayamu"] },
    { title: "దేవర నీ దీవెనెలు", href: "songs/wedding songs/devara nee devenalu.html", category: "wedding", aliases: ["Devera Nee Devenalu"] },
    { title: "మానవుల మేలు కొరకు", href: "songs/wedding songs/manavula melu koraku.html", category: "wedding", aliases: ["Manavula Melu Koraku"] },
    { title: "దేవుడే జతపరచిన జంట", href: "songs/wedding songs/devude jathaparichina janta.html", category: "wedding", aliases: ["Devude Jathaparichina Janta"] },
    { title: "ఇద్దరొక్కటిగా మారేటి మధురమైన", href: "songs/wedding songs/edharokatiga mareti.html", category: "wedding", aliases: ["Edharokatiga Mareti Maduramaina", "ఇద్దరొక్కటిగా మారేటి మధురమైన క్షణము"] },
    { title: "గుణవతి అయిన భార్య", href: "songs/wedding songs/gunavathi ayna barya.html", category: "wedding", aliases: ["Gunavathi Ayna Bharya"] },
    { title: "కలిసేటి అందాల అనుబంధమే", href: "songs/wedding songs/kaliseti andhala.html", category: "wedding", aliases: ["Kaliseti Andhala"] },
    { title: "ఓ సంఘమా సర్వాంగమా", href: "songs/wedding songs/o sangama sarvangama.html", category: "wedding", aliases: ["O Sangama Sarvangama"] },
    { title: "పరమున నిర్ణయమే", href: "songs/wedding songs/paramuna nirnayame.html", category: "wedding", aliases: ["Paramuna Nirnayame"] },
    { title: "విరిసిన హృదయాలకు", href: "songs/wedding songs/virisina hrudayalaku.html", category: "wedding", aliases: ["Virisina Hrudayalaku"] },
    { title: "రక్షకుని జన్మస్థలమా", href: "songs/christimas songs/rakshakuni janma sthalama .html", category: "christmas", aliases: ["Rakshakuni Janma Sthalama"] },
    { title: "బెత్లహేములో సందడి", href: "songs/christimas songs/bethlahemulo sandhadii.html", category: "christmas", aliases: ["Bethlahemulo Sandhadii"] },
    { title: "కన్య మరియకు", href: "songs/christimas songs/kanyamariyaku.html", category: "christmas", aliases: ["Kanyamariyaku"] },
    { title: "క్రీస్తు పుట్టెను పశులపాకలో", href: "songs/christimas songs/kristhu puttenu.html", category: "christmas", aliases: ["Kristhu Puttenu"] },
    { title: "రాజులకు రాజు పుట్టెనన్నయ్య", href: "songs/christimas songs/rajulaku rajuputeannaya.html", category: "christmas", aliases: ["Rajulaku Rajuputeannaya"] },
    { title: "తూర్పుదిక్కు చుక్క బుట్టె", href: "songs/christimas songs/thurpudhiku chukka.html", category: "christmas", aliases: ["Thurpudhiku Chukka"] },
    { title: "బాలుడు కాదమ్మో", href: "songs/christimas songs/baludu kadhammo.html", category: "christmas", aliases: ["Baludu Kadhammo"] },
    { title: "ఇది శుభోదయం", href: "songs/christimas songs/edhi shubodhayam.html", category: "christmas", aliases: ["Edhi Shubodhayam"] },
    { title: "రారే చూతము రాజసుతుని", href: "songs/christimas songs/raare chuthamu raja.html", category: "christmas", aliases: ["Raare Chuthamu Raja"] },
    { title: "శ్రీ యేసుండు జన్మించె", href: "songs/christimas songs/sriyesundu janminche reyilo.html", category: "christmas", aliases: ["Sriyesundu Janminche Reyilo", "శ్రీ యేసుండు జన్మించె రేయిలో"] },
    { title: "తార వెలిసింది", href: "songs/christimas songs/thaara velasindhi.html", category: "christmas", aliases: ["Thaara Velasindhi"] },
    { title: "వింతైన తారక", href: "songs/christimas songs/vinthayna thaaraka.html", category: "christmas", aliases: ["Vinthayna Thaaraka"] },
    { title: "యేసే జన్మించెరా తమ్ముడా", href: "songs/christimas songs/yese janminchera thammuda.html", category: "christmas", aliases: ["Yese Janminchera Thammuda"] },
    { title: "చలి రాతిరి ఎదురు", href: "songs/christimas songs/chalirathiri adhuru.html", category: "christmas", aliases: ["Chalirathiri Adhuru", "చలి రాతిరి ఎదురు చూసే"] },
    { title: "ఓ సద్భాక్తులారా లోక", href: "songs/christimas songs/o sadhbodhakulara loka.html", category: "christmas", aliases: ["O Sadhbodhakulara Loka", "ఓ సద్భాక్తులారా లోక రక్షకుండు"] },
    { title: "రాజాధి రాజుగా లోకాన", href: "songs/christimas songs/rajadhi rajuga lokana.html", category: "christmas", aliases: ["Rajadhi Rajuga Lokana"] },
    { title: "వెలసెనులే గగనాన తూర్పుతార", href: "songs/christimas songs/velisenule gaganana.html", category: "christmas", aliases: ["Velisenule Gaganana"] },
    { title: "ఆకాశ వీధుల్లో ఆనందం", href: "songs/christimas songs/akashavidhulo.html", category: "christmas", aliases: ["Akashavidhulo"] },
    { title: "జగమంతా సంబరమే", href: "songs/christimas songs/jagamantha sambarame.html", category: "christmas", aliases: ["Jagamantha Sambarame"] },
    { title: "రాజులకు రాజంట", href: "songs/christimas songs/rajulaku rajanta.html", category: "christmas", aliases: ["Rajulaku Rajanta"] },
    { title: "రారాజు పుట్టాడోయ్", href: "songs/christimas songs/raraju puttadoi.html", category: "christmas", aliases: ["Raraju Puttadoi"] },
    { title: "సీయోను పాటలు సంతోషముగా", href: "songs/funeral songs/siyonu patalu santhoshamuga.html", category: "funeral", aliases: ["Siyonu Patalu Santhoshamuga"] },
    { title: "నూతన యెరుషలేమ్ దిగివచ్చుచున్నది", href: "songs/wedding songs/nuthana yerushalem dhigivachu.html", category: "wedding", aliases: ["Nuthana Yerushalem Dhigivachu", "Nuthana Yerushalem Dhigivachuchunadhi"] },
    { title: "ఎక్కడెక్కడో పుట్టి", href: "songs/wedding songs/yekkadekkado putti.html", category: "wedding", aliases: ["Yekkadekkado Putti"] },
    { title: "నా జీవిత భాగస్వామివి", href: "songs/wedding songs/na jeevitha bagaswamivi.html", category: "wedding", aliases: ["Na Jeevitha Bagaswamivi Neevu", "నా జీవిత భాగస్వామివి నీవు"] },
    { title: "గొట్టెపిల్ల వివాహోత్సవ సమయంబు", href: "songs/wedding songs/goreepilla varochaavam.html", category: "wedding", aliases: ["Goreepilla Varochaavam", "గొట్టెపిల్ల వివాహోత్సవ సమయంబు వచ్చెను"] },
    { title: "బలియైతవా నా యేసయ్యా", href: "songs/holycommunionsongs/baliayithiva na yessaya.html", category: "communion", aliases: ["Baliayithiva Na Yessaya"] },
    { title: "నీ రక్తమే నీ", href: "songs/holycommunionsongs/ne rakthame ne rakthame.html", category: "communion", aliases: ["Ne Rakthame Ne Rakthame", "నీ రక్తమే నీ రక్తమే"] },
    { title: "క్రీస్తే సర్వాధికారి", href: "songs/holycommunionsongs/kristhesarvadhikari.html", category: "communion", aliases: ["Kristhesarvadhikari", "Kristhes Arvadhikari"] },
    { title: "చాల చాల మంచివాడు", href: "songs/sundayschoolsongs/chala chala manchivadu.html", category: "sunday-school", aliases: ["Chala Chala Manchivadu", "చాల చాల మంచివాడు నా యేసయ్య"] },
    { title: "చిత్ర చిత్రాల వాడే", href: "songs/sundayschoolsongs/chitra chitrala vade.html", category: "sunday-school", aliases: ["Chitra Chitrala Vade", "చిత్ర చిత్రాల వాడే మన యేసయ్య"] },
    { title: "పరిశుద్ధ పరిశుద్ధ", href: "songs/wedding songs/parishudha parishudha.html", category: "wedding", aliases: ["Parishudha Parishudha"] },
    { title: "వందనమే యేసునకు", href: "songs/wedding songs/vandhaname yesunaku.html", category: "wedding", aliases: ["Vandhaname Yesunaku"] },
    { title: "కృపామయుడా నీలోన", href: "songs/hossanaministrysongs/krupamayuda neelona.html", category: "hossana", aliases: ["Krupamayuda Neelona", "Krupamayuda Neelona Nivasimpajesinandhuna"] },
    { title:"ఆశ్చర్యమైన ప్రేమ కల్వరిలోని","href":"songs/praise songs/acharyamaina prema.html","category":"praise","aliases":["acharyamaina prema", "పల్లవి : ఆశ్చర్యమైన ప్రేమ కల్వరిలోని ప్రేమ మరణముకంటే"]},
    { title:"ఆకాశ వాసులార యెహోవాను","href":"songs/praise songs/akaashaa vasulaara.html","category":"praise","aliases":["akaashaa vasulaara", "పల్లవి : ఆకాశ వాసులార యెహోవాను స్తుతియించుడి"]},
    {title:"ఆకాశ వాకిళ్ళు విప్పుతాడు","href":"songs/praise songs/akashavakillu vipputhadu.html","category":"praise","aliases":["akashavakillu vipputhadu", "ఆకాశ వాకిళ్ళు విప్పుతాడు పట్టరాని దీవెనలు కురిపిస్తాడు - 2"]},
    {title :"ఆనందం సంతోషమే నా","href":"songs/praise songs/anandham santhoshame nayesuni.html","category":"praise","aliases":["anandham santhoshame nayesuni", "పల్లవి : ఆనందం సంతోషమే - నా యేసుని సన్నిదిలో"]},
    {title:"ఆయనే నా సంగీతము","href":"songs/praise songs/ayaney na sangeethamu.html","category":"praise","aliases":["ayaney na sangeethamu", "'పలవి : ఆయనే నా సంగీతము బలమైన కోటయును"]},
    {title:"భజియింతుము రారే యేసుని","href":"songs/praise songs/bajiyinthumu raare yesuni.html","category":"praise","aliases":["bajiyinthumu raare yesuni", "భజియింతుము రారే యేసుని స్తోత్ర గీతముతో గళములెత్తి కీర్తింతుము శ్రేష్ఠ గానముతో (2) కొనియాడి పాడెదము కీర్తించి పొగడెదము (4) భజియింతుము॥"]},
    {title:"బంగారం అడుగలేదు వజ్రాల్ని","href":"songs/praise songs/bangaram adugaledhu.html","category":"praise","aliases":["bangaram adugaledhu", "బంగారం అడుగలేదు వజ్రాల్ని అడుగలేదు హృదయాన్ని అడిగాడయ్యా"]},
    {title:"దేవ సంస్తుతి చేయవే","href":"songs/praise songs/deva samsthuthi cheyave.html","category":"praise","aliases":["deva samsthuthi cheyave", "దేవ సంస్తుతి చేయవే మనసా శ్రీ-మంతుడగు"]},
    {title:"దేవది దేవుడు....","href":"songs/praise songs/devadhi devudu.html","category":"praise","aliases":["devadhi devudu", "దేవది దేవుడు....మహోపకారుడు మహత్యము గల మహారాజు.........2"]},
    {title:"దేవుని స్తుతియించుడి ఎల్లపుడు","href":"songs/praise songs/devuni sthuthiyinchudi yellapudu.html","category":"praise","aliases":["devuni sthuthiyinchudi yellapudu", "పల్లవి : దేవుని స్తుతియించుడి ఎల్లపుడు దేవుని స్తుతియించుడి."]},
    {title:"ఏ తెగులు నీ","href":"songs/praise songs/e thegulu na gudaramu.html","category":"praise","aliases":["e thegulu na gudaramu", "పల్లవి : ఏ తెగులు నీ గుడారము సమీపించదయ్యా(2)"]},
    {title:"ఎగురుతున్నది విజయపతాకం యేసురక్తమే","href":"songs/praise songs/eguruthunnadhi vijayapathakam.html","category":"praise","aliases":["eguruthunnadhi vijayapathakam", "పల్లవి : ఎగురుతున్నది విజయపతాకం యేసురక్తమే మా జీవిత విజయం"]},
    {title:"ఎరుగని రీతిగా నన్ను","href":"songs/praise songs/erugani reethiga nanu.html","category":"praise","aliases":["erugani reethiga nanu", "ఎరుగని రీతిగా నన్ను దర్శించేనే నీ కృప (2) ఇంతవరకు కాచెనే చెంతనుండి నీ కృప అంతము వరకు నడిపించునే అంతేలేని నీ కృప"]},
    {title:"నీ కృప చేతనే","href":"songs/praise songs/nee krupa chethaney.html","category":"praise","aliases":["nee krupa chethaney", "పల్లవి: నీ కృప చేతనే నను బ్రతికించితివి యేసయ్య '2'"]},
    {title:"పాపంలేని నీతిమంతులు ఎవరూ","href":"songs/praise songs/papamuleni parishudhudu.html","category":"praise","aliases":["papamuleni parishudhudu", "ప॥ పాపంలేని నీతిమంతులు - ఎవరూ లేరండి పాపం వలన వచ్చే జీతం - నిత్యనకమండీ ఆ పాపం పోకుంటే - నీకు పరేషాన్ బాయి పరేషాన్ బాయి - పరేషాన్ బాయి"]},
    {title:"పరలోకంలో ఉన్నా నాయేసు","href":"songs/praise songs/paralokamulo unna na yesu.html","category":"praise","aliases":["paralokamulo unna na yesu"]},
    {title:"రాజా నీ సన్నిధిలోనే","href":"songs/praise songs/raja nee sanidhilone.html","category":"praise","aliases":["raja nee sanidhilone", "రాజా నీ సన్నిధిలోనే ఉంటానయ్య"]},
    {title:"యేసు నామం సుందర","href":"songs/praise songs/sundhara sundhara namam.html","category":"praise","aliases":["sundhara sundhara namam", "యేసు నామం సుందర నామం"]},
    {title:"యెహోవాను నమ్మువారు సీయోను","href":"songs/praise songs/yehovanu nammuvaru.html","category":"praise","aliases":["yehovanu nammuvaru", "యెహోవాను నమ్మువారు సీయోను కొండ వలెనుందురు"]},
    {title:"యేసయ్య నీ నామ","href":"songs/praise songs/yessaya nee namaganam.html","category":"praise","aliases":["yessaya nee namaganam", "పల్లవి : యేసయ్య నీ నామ గానం - నేపాడెద జీవితాంతం"]},
    {title:"యేసయ్యా నిన్ను చూడాలని","href":"songs/praise songs/yessaya neenu chudalani asha.html","category":"praise","aliases":["yessaya neenu chudalani asha", "యేసయ్యా నిన్ను చూడాలని ఆశ మెస్సయ్యా నిన్ను చేరాలని ఆశ (2)"]},
    {title:"యేసు రాజుగా వచ్చుచున్నాడు","href":"songs/praise songs/yesurajuga vachuchunadu.html","category":"praise","aliases":["yesurajuga vachuchunadu"]},
    {title:"యేసు రాజా నీ","href":"songs/worship songs/raja nee bhavanamulo.html","category":"worship","aliases":["raja nee bhavanamulo", "(యేసు) రాజా నీ భవనములో"]},
    {"title":"ఆనంధ తైలాభిషేకము","href":"songs/worship songs/anandha thailabhishekamu nimmu.html","category":"worship","aliases":["anandha thailabhishekamu nimmu"]},
    {"title":"ఆరాధన స్తుతి ఆరాధన","href":"songs/worship songs/aradhana sthuthi aradhana.html","category":"worship","aliases":["aradhana sthuthi aradhana"]},
    {"title":"అర్హుడవు నీవే","href":"songs/worship songs/arhudavu neeve ma goppa.html","category":"worship","aliases":["arhudavu neeve ma goppa"]},
    {"title":"అత్యున్నత సింహాసనముపై","href":"songs/worship songs/athyuntha simhasanamupai.html","category":"worship","aliases":["athyuntha simhasanamupai"]},
    {"title":"జీవనదిని నా","href":"songs/worship songs/jeevanadhini na hrudhayamulo.html","category":"worship","aliases":["jeevanadhini na hrudhayamulo"]},
    {"title":"కన్నీళ్ళే ఖాయమని","href":"songs/worship songs/kannele kayamani.html","category":"worship","aliases":["kannele kayamani"]},
    {"title":"క్రీస్తునందు ఉన్నవారికి","href":"songs/worship songs/kristhunandhu unnavariki.html","category":"worship","aliases":["kristhunandhu unnavariki"]},
    {"title":"నా జీవం నా","href":"songs/worship songs/na jeevam na sarvam.html","category":"worship","aliases":["na jeevam na sarvam","నా జీవం నా సర్వం"]},
    {"title":"నా ప్రాణ ప్రియుడా","href":"songs/worship songs/na pranapriyuda nayesu.html","category":"worship","aliases":["na pranapriyuda nayesu"]},
    {"title":"నా సహాయకుడా","href":"songs/worship songs/na sahayakuda na vimochakuda.html","category":"worship","aliases":["na sahayakuda na vimochakuda"]},
    {"title":"నా ప్రియుడా యేసునాధా","href":"songs/worship songs/napriyuda yesu nadha.html","category":"worship","aliases":["napriyuda yesu nadha"]},
    {"title":"నీవే నా దేవుడవు","href":"songs/worship songs/neeve na devudavu ninaradhinthunu.html","category":"worship","aliases":["neeve na devudavu ninaradhinthunu"]},
    {"title":"నీ ప్రేమా","href":"songs/worship songs/niprema nikaruna nisneham.html","category":"worship","aliases":["niprema nikaruna nisneham"]},
    {"title":"ఓ తల్లి కన్నను","href":"songs/worship songs/o thalli kannanu.html","category":"worship","aliases":["o thalli kannanu"]},
    {"title":"శుభవేళలో నీ మోమును","href":"songs/worship songs/shubavelalo nee momunu chuchi.html","category":"worship","aliases":["shubavelalo nee momunu chuchi"]},
    {"title":"స్తుతియించెద నీ నామం","href":"songs/worship songs/sthuthiyincheda nee namam deva.html","category":"worship","aliases":["sthuthiyincheda nee namam deva"]},
    {"title":"తండ్రి దేవా ఆరాధించేదం","href":"songs/worship songs/thandri deva aradhinchedamu.html","category":"worship","aliases":["thandri deva aradhinchedamu"]},
    {"title":"యెహోవా నా కాపరి","href":"songs/worship songs/yehova nakapari yehova naopiri.html","category":"worship","aliases":["yehova nakapari yehova naopiri"]},
    {"title":"యేసు నీవే చాలు","href":"songs/worship songs/yesu neeve chalu naku.html","category":"worship","aliases":["yesu neeve chalu naku"]},
    {"title":"ఆరాధనకు యోగ్యుడా","href":"songs/worship songs/aradanaku yogyuda.html","category":"worship","aliases":["aradanaku yogyuda"]},
    {"title":"ఆరాధన ఆరాధన","href":"songs/worship songs/aradhana aradhana.html","category":"worship","aliases":["aradhana aradhana"]},
    {"title":"కన్నులు జారిన కన్నీళ్లు","href":"songs/worship songs/kannula jarina.html","category":"worship","aliases":["kannula jarina"]},
    {"title":"నాకు నీవే కదా","href":"songs/worship songs/naku neeve kadha adharam.html","category":"worship","aliases":["naku neeve kadha adharam"]},
    {"title":"దేవా ఈ జీవితం","href":"songs/worship songs/deva e jeevitham nikankitham.html","category":"worship","aliases":["deva e jeevitham nikankitham","దేవా ఈ జీవితం నీకంకితం"]},
    {"title":"ఇంకా స్తుతింతున్","href":"songs/worship songs/inka sthuthistha inka kirthistha.html","category":"worship","aliases":["inka sthuthistha inka kirthistha","ఇంకా స్తుతింతున్ ఇంకా కీర్తింతున్"]},
    {"title":"కల్వరి సిలువ సిలువలో","href":"songs/worship songs/kalvari silva silvalo.html","category":"worship","aliases":["kalvari silva silvalo","కల్వరి సిలువ సిలువలో"]},
    {"title":"దేవా నీ కృప","href":"songs/worship songs/deva nee krupaentho.html","category":"worship","aliases":["deva nee krupaentho"]},
    {"title":"ఈ దినము నా యెడల","href":"songs/worship songs/e dhinamu na yedala.html","category":"worship","aliases":["e dhinamu na yedala"]},
    {"title":"స్థిరపరచువాడవు","href":"songs/worship songs/emaina cheyagalvu.html","category":"worship","aliases":["emaina cheyagalvu"]},
    {"title":"ఎందుకో నన్నింతగ","href":"songs/worship songs/endhuko nanithaga preminchithivo.html","category":"worship","aliases":["endhuko nanithaga preminchithivo"]},
    {"title":"ఎంత కృపామయుడవు","href":"songs/worship songs/entha krupa mayudavu.html","category":"worship","aliases":["entha krupa mayudavu"]},
    {"title":"జీవముగలవాడు","href":"songs/worship songs/jeevamu gala vadu na .html","category":"worship","aliases":["jeevamu gala vadu na"]},
    {"title":"కుమ్మరి  చేతిలో మంటి","href":"songs/worship songs/kumarichethilo mattivale.html","category":"worship","aliases":["kumarichethilo mattivale"]},
    {"title":"లెక్కించలేని స్తోత్రముల్","href":"songs/worship songs/lekinchaleni sthoramul deva.html","category":"worship","aliases":["lekinchaleni sthoramul deva"]},
    {"title":"మహిమ నీకే ప్రభు","href":"songs/worship songs/mahima neeke prabhu.html","category":"worship","aliases":["mahima neeke prabhu"]},
    {"title":"నను ప్రేమించిన","href":"songs/worship songs/nanu preminchina na yessaya.html","category":"worship","aliases":["nanu preminchina na yessaya"]},
    {"title":"నీ ఆరాధన నా సుభాగ్యమే","href":"songs/worship songs/nee aradhana naa .html","category":"worship","aliases":["nee aradhana naa"]},
    {"title":"సంవత్సరములు గతియించు","href":"songs/worship songs/samvatsaramulu gatinchuchunda.html","category":"worship","aliases":["samvatsaramulu gatinchuchunda"]},
    {"title":"స్తుతి సింహసనాసీనుడా","href":"songs/worship songs/simhasanashinuda na sthuthulaku.html","category":"worship","aliases":["simhasanashinuda na sthuthulaku"]},
    {"title":"తల్లిఓడిలో","href":"songs/worship songs/thalliodilo pavalinche.html","category":"worship","aliases":["thalliodilo pavalinche"]},
    {"title":"యావెహ్ రాఫ","href":"songs/worship songs/yaahweh raaphah.html","category":"worship","aliases":["yaahweh raaphah"]},
    {"title":"యేసుతో సహావాసము","href":"songs/worship songs/yesutho sahawasamu valana.html","category":"worship","aliases":["yesutho sahawasamu valana"]},
    {"title":"నిన్నే నే నమ్ముకున్నాను","href":"songs/worship songs/adhbutham cheyumaya ma jevithamlo.html","category":"worship","aliases":["adhbutham cheyumaya ma jevithamlo"]},
    { title: "అమ్మ కన్నమిన్నగా", href: "songs/worship songs/ammakanna minnaga.html", category: "worship", aliases: ["ammakanna minnaga"] },
    { title: "బంగారు తండ్రి", href: "songs/worship songs/bangaruthandri na yessaya.html", category: "worship", aliases: ["bangaruthandri na yessaya"] },
    { title: "ఏదైనా ఏమైనా", href: "songs/worship songs/edaina emaina.html", category: "worship", aliases: ["edaina emaina"] },
    { title: "ఏది ఏమైనగాని", href: "songs/worship songs/edhi emaina gani.html", category: "worship", aliases: ["edhi emaina gani"] },
    { title: "ఎల్ షమా", href: "songs/worship songs/elshama.html", category: "worship", aliases: ["elshama"] },
    { title: "ఎవరు ఉన్నా లేకున్నా", href: "songs/worship songs/evaru unna lekunna emi.html", category: "worship", aliases: ["evaru unna lekunna emi"] },
    { title: "కన్నీరేలమ్మా…", href: "songs/worship songs/kaneerelamma karuninchu yesu.html", category: "worship", aliases: ["kaneerelamma karuninchu yesu"] },
    { title: "మంచుకన్న చల్లనైనది", href: "songs/worship songs/manchukanna challanainadhi.html", category: "worship", aliases: ["manchukanna challanainadhi"] },
    { title: "నా బలమంతా నీవేనయ్యా", href: "songs/worship songs/na balamantha neevenaya.html", category: "worship", aliases: ["na balamantha neevenaya"] },
    { title: "నిన్ను తలచి నను", href: "songs/worship songs/neenu thalachi nanu nenu .html", category: "worship", aliases: ["neenu thalachi nanu nenu"] },
    { title: "నిను పోలిన వారెవరూ", href: "songs/worship songs/nenu polina varevaru.html", category: "worship", aliases: ["nenu polina varevaru"] },
    { title: "ఓర్చుకో ఈ శ్రమలు", href: "songs/worship songs/orchuko e shremalu kontha.html", category: "worship", aliases: ["orchuko e shremalu kontha"] },
    { title: "ప్రియా యేసు రాజా", href: "songs/worship songs/priya yesu raja nee raaka.html", category: "worship", aliases: ["priya yesu raja nee raaka"] },
    { title: "ప్రియుడా నీ ప్రేమ", href: "songs/worship songs/priyuda nee prema padhamul.html", category: "worship", aliases: ["priyuda nee prema padhamul"] },
    { title: "శుభవేళ స్తోత్రబలి", href: "songs/worship songs/shubhavela sthotrabali.html", category: "worship", aliases: ["shubhavela sthotrabali"] },
    { title: "సుందరుడా… అతిశయుడా…", href: "songs/worship songs/sundharuda athisheyuda.html", category: "worship", aliases: ["sundharuda athisheyuda"] },
    { title: "స్తుతి చేయుచున్నాము", href: "songs/worship songs/sthuthicheyuchunamu.html", category: "worship", aliases: ["Sthuthicheyuchunamu"] },
    { title: "ప్రేమతో నిన్ను ఆరాధింతును", href: "songs/worship songs/prematho ninnu.html", category: "worship", aliases: ["Prematho Ninnu"] },
    { title: "నీ రూపము నాలోన", href: "songs/worship songs/nee rupamnalona.html", category: "worship", aliases: ["Nee Rupamnalona"] },
    { title: "నీ ఆనంద తైలముతో", href: "songs/worship songs/nee anandathailabishekamu.html", category: "worship", aliases: ["Nee Anandathailabishekamu"] },
    { title: "నా జీవయాత్ర నీ", href: "songs/worship songs/na jeevaa yathra nee.html", category: "worship", aliases: ["Na Jeevaa Yathra Nee"] },
    { title: "నా జీవితా యాత్ర", href: "songs/worship songs/na jeevithaa yathra.html", category: "worship", aliases: ["Na Jeevithaa Yathra"] },
    { title: "నీ సాక్షిగనే జీవించెదను", href: "songs/worship songs/nee sakshiganey jeevinvhedanu.html", category: "worship", aliases: ["Nee Sakshiganey Jeevinvhedanu"] },
    { title: "నీవు తప్ప నాకీ లోకంలో", href: "songs/worship songs/neevu thappa e lokamlo.html", category: "worship", aliases: ["Neevu Thappa E Lokamlo"] },
    { title: "నేనంటే నీకెందుకో ఈ", href: "songs/worship songs/nenante neekendhuku .html", category: "worship", aliases: ["Nenante Neekendhuku"] },
    { title: "రాజా జగమేరిగినా", href: "songs/worship songs/raja jagamerigina nayesu.html", category: "worship", aliases: ["Raja Jagamerigina Nayesu"] },
    { title: "స్తుతి సింహసనాసీనుడా", href: "songs/worship songs/sthuthi simhasana sinuda.html", category: "worship", aliases: ["Sthuthi Simhasana Sinuda"] },
    { title: "కృప నుండి కృపకు", href: "songs/worship songs/krupa undi krupaku.html", category: "worship", aliases: ["Krupa Undi Krupaku"] },
    { title: "కన్నీళ్ళు విడిచీ", href: "songs/worship songs/kannilu vidachi nee.html", category: "worship", aliases: ["Kannilu Vidachi Nee"] },
    {"title":"దేవా నీ నామము","href":"songs/worship songs/deva nee namamu.html","category":"worship","aliases":["deva nee namamu"]},
    {"title":"నా తోడుగా వున్నవాడవే","href":"songs/worship songs/na thoduga unnavadave.html","category":"worship","aliases":["na thoduga unnavadave"]},
    {"title":"ఈ జీవితం విలువైనది","href":"songs/funeral songs/e jeevitham.html","category":"funeral","aliases":["e jeevitham"]},
    {"title":"మనిషిగా పుట్టినోడు","href":"songs/funeral songs/manishiga puttinodu.html","category":"funeral","aliases":["manishiga puttinodu"]},
    {"title":"నా జీవిత సాగరమున","href":"songs/funeral songs/na jeevitha sagaraamuna.html","category":"funeral","aliases":["na jeevitha sagaraamuna"]},
    {"title":"పరదేశులమో ప్రియులారా","href":"songs/funeral songs/paradesulamupriyulara.html","category":"funeral","aliases":["paradesulamupriyulara"]},
    {"title":"పరలోకమే నా అంతఃపురం","href":"songs/funeral songs/paralokame na anthapuram.html","category":"funeral","aliases":["paralokame na anthapuram"]},
    {"title":"పరవాసిని నే","href":"songs/funeral songs/paravasini ne jagamuna.html","category":"funeral","aliases":["paravasini ne jagamuna"]},
    {"title":"పొందితిని నేను ప్రభువా","href":"songs/funeral songs/pondhithini nenu.html","category":"funeral","aliases":["pondhithini nenu"]},
    {"title":"ఎలాంటి వాడనైనా","href":"songs/funeral songs/alantivadanaina.html","category":"funeral","aliases":["alantivadanaina"]},
    {"title":"ఎమున్నది ఈలోకములో","href":"songs/funeral songs/amunadhi e lokamulo.html","category":"funeral","aliases":["amunadhi e lokamulo"]},
    {"title":"చూడాలని లేదా","href":"songs/funeral songs/chudalaniledha aa devuni.html","category":"funeral","aliases":["chudalaniledha aa devuni"]},
    {"title":"ఎన్నినాళ్ళ గమనమో","href":"songs/funeral songs/ennala gamanamo.html","category":"funeral","aliases":["ennala gamanamo"]},
    {"title":"ఎవరికి ఎవరో ఈ","href":"songs/funeral songs/evarariki evaro.html","category":"funeral","aliases":["evarariki evaro"]},
    {"title":"గూడు విడచి వెళ్ళినా","href":"songs/funeral songs/gudu vidachi.html","category":"funeral","aliases":["gudu vidachi"]},
    {"title":"కండ్లు తెరిస్తె వెలుగురా","href":"songs/funeral songs/kandlutheristhe velugura.html","category":"funeral","aliases":["kandlutheristhe velugura"]},
    {"title":"లోకమును విడిచి","href":"songs/funeral songs/lokamunu vidichivella.html","category":"funeral","aliases":["lokamunu vidichivella"]},
    {"title":"మానవుడా ఓ","href":"songs/funeral songs/manavuda o manavuda.html","category":"funeral","aliases":["manavuda o manavuda"]},
    {"title":"మూడు నాళ్ళ ముచ్చట","href":"songs/funeral songs/mudunalla muchatakosam.html","category":"funeral","aliases":["mudunalla muchatakosam"]},
    {"title":"నమ్మవద్దు నమ్మవద్దు","href":"songs/funeral songs/nammavadhu nammavadhu.html","category":"funeral","aliases":["nammavadhu nammavadhu"]},
    {"title":"నేడు ఇక్కడ రేపు","href":"songs/funeral songs/nedu ikkadarepu.html","category":"funeral","aliases":["nedu ikkadarepu"]},
    {"title":"పరలోకమే నా మాట","href":"songs/funeral songs/paralokame na mata.html","category":"funeral","aliases":["paralokame na mata"]},
    {"title":"పూవ్వుల వంటి","href":"songs/funeral songs/puvulantidhi e jeevitham.html","category":"funeral","aliases":["puvulantidhi e jeevitham"]},
    {"title":"శృంగార నగర","href":"songs/funeral songs/shrungara nagaramandhu.html","category":"funeral","aliases":["shrungara nagaramandhu"]},
  ];
  const siteRoot = new URL(".", document.currentScript.src);

  const storage = {
    get(key, fallback) {
      try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); }
      catch (_) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (_) { return false; }
    }
  };
  const keys = { theme: "sionRajuLyrics.theme", favorites: "sionRajuLyrics.favorites", recent: "sionRajuLyrics.recent" };
  const resolveHref = song => new URL(song.href, siteRoot).href;
  const normalizeSearch = value => String(value).normalize("NFKC").toLocaleLowerCase().replace(/[\p{P}\p{S}\p{Z}\s]+/gu, "");
  const normalizedPath = value => {
    try { return decodeURIComponent(new URL(value, siteRoot).pathname).replace(/\\/g, "/").toLocaleLowerCase(); }
    catch (_) { return String(value).toLocaleLowerCase(); }
  };
  const favorites = new Set((storage.get(keys.favorites, []) || []).filter(value => songs.some(song => normalizedPath(song.href) === normalizedPath(value))));
  const recent = (storage.get(keys.recent, []) || []).filter(value => songs.some(song => normalizedPath(song.href) === normalizedPath(value)));
  const songForLocation = songs.find(song => normalizedPath(resolveHref(song)) === normalizedPath(location.href));

  function saveFavorites() { storage.set(keys.favorites, [...favorites]); }
  function saveRecent() { storage.set(keys.recent, recent.slice(0, 5)); }
  function setStatus(message) {
    let status = document.querySelector(".song-status");
    if (!status) {
      status = document.createElement("p");
      status.className = "song-status";
      status.setAttribute("aria-live", "polite");
      const panel = document.querySelector(".lyric-panel");
      if (panel) panel.append(status);
      else document.getElementById("searchMessage")?.replaceWith(status);
    }
    if (status) status.textContent = message;
  }

  function renderThemeButton() {
    const nav = document.querySelector(".site-nav");
    if (!nav || nav.querySelector("#themeToggle")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.id = "themeToggle";
    button.className = "theme-toggle";
    button.setAttribute("aria-label", "Switch to dark mode");
    button.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      storage.set(keys.theme, next);
      updateThemeButton();
    });
    nav.append(button);
    updateThemeButton();
  }
  function updateThemeButton() {
    const button = document.getElementById("themeToggle");
    if (!button) return;
    const dark = document.documentElement.dataset.theme === "dark";
    button.textContent = dark ? "☀ Light" : "☾ Dark";
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    button.setAttribute("aria-pressed", String(dark));
  }

  function favoriteButton(song, compact = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = compact ? "favorite-button favorite-card-button" : "favorite-button";
    button.dataset.favorite = song.href;
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const wasFavorite = favorites.has(song.href);
      if (wasFavorite) favorites.delete(song.href); else favorites.add(song.href);
      saveFavorites();
      updateFavoriteButtons();
      if (document.getElementById("songCatalog")) renderCatalog();
      if (document.getElementById("recentlyViewed")) renderRecent();
      setStatus(wasFavorite ? "Removed from favourites." : "Added to favourites.");
    });
    updateFavoriteButton(button, song);
    return button;
  }
  function updateFavoriteButton(button, song) {
    const active = favorites.has(song.href);
    button.textContent = active ? "♥" : "♡";
    button.setAttribute("aria-label", active ? `Remove ${song.title} from favourites` : `Add ${song.title} to favourites`);
    button.setAttribute("aria-pressed", String(active));
    button.title = active ? "Remove from favourites" : "Add to favourites";
  }
  function updateFavoriteButtons() {
    document.querySelectorAll("[data-favorite]").forEach(button => {
      const song = songs.find(item => item.href === button.dataset.favorite);
      if (song) updateFavoriteButton(button, song);
    });
  }

  function createCard(song) {
    const article = document.createElement("article");
    article.className = "card song-card";
    article.dataset.song = song.title;
    article.dataset.category = song.category;
    const link = document.createElement("a");
    link.className = "song-card-link";
    link.href = resolveHref(song);
    const title = document.createElement("h3");
    title.textContent = song.title;
    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    link.append(title, arrow);
    article.append(link, favoriteButton(song, true));
    return article;
  }

  function renderCatalog() {
    const catalog = document.getElementById("songCatalog");
    if (!catalog) return;
    const query = normalizeSearch(document.getElementById("songSearch")?.value || "");
    const category = document.getElementById("categoryFilter")?.value || "all";
    const onlyFavorites = document.getElementById("favoritesOnly")?.getAttribute("aria-pressed") === "true";
    let count = 0;
    for (const type of ["worship", "praise", "hossana", "wedding", "christmas", "funeral", "communion", "sunday-school"]) {
      const section = catalog.querySelector(`[data-category="${type}"]`);
      const grid = section?.querySelector(".cards");
      if (!section || !grid) continue;
      grid.replaceChildren();
      const matched = songs.filter(song => song.category === type && (!query || [song.title, ...(song.aliases || [])].some(value => normalizeSearch(value).includes(query))) && (category === "all" || category === type) && (!onlyFavorites || favorites.has(song.href)));
      matched.forEach(song => grid.append(createCard(song)));
      section.classList.toggle("hidden", matched.length === 0);
      count += matched.length;
    }
    const message = document.getElementById("searchMessage");
    if (message) message.textContent = count ? `${count} song${count === 1 ? "" : "s"} shown.` : "No songs match these filters.";
    updateFavoriteButtons();
  }

  function renderRecent() {
    const list = document.getElementById("recentlyViewed");
    if (!list) return;
    list.replaceChildren();
    const viewed = recent.map(href => songs.find(song => song.href === href)).filter(Boolean);
    viewed.forEach(song => {
      const article = document.createElement("article");
      article.className = "card song-card recent-card";
      const link = document.createElement("a");
      link.className = "song-card-link";
      link.href = resolveHref(song);
      const title = document.createElement("h3");
      title.textContent = song.title;
      link.append(title);
      article.append(link, favoriteButton(song, true));
      list.append(article);
    });
    const empty = document.getElementById("recentEmpty");
    if (empty) empty.classList.toggle("hidden", viewed.length > 0);
  }

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(text); return true; } catch (_) { /* try the local fallback below */ }
    }
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (_) { copied = false; }
    field.remove();
    return copied;
  }

  async function shareSong(song) {
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: song.title, text: `${song.title} — Sion Raju Lyrics`, url });
        setStatus("Share options opened.");
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    const success = await copyText(url);
    setStatus(success ? "Song link copied to clipboard." : "Sharing and copying are unavailable in this browser.");
  }

  function compactLyricsForDisplay(panel) {
    const lyrics = panel.querySelector("#lyrics, .lyrics");
    if (!lyrics) return;

    const hasBreaks = lyrics.querySelector("br") !== null;
    const preserveSourceLines = !hasBreaks || lyrics.tagName === "PRE";
    const walker = document.createTreeWalker(lyrics, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
      let text = (node.nodeValue || "").replace(/\r\n?/g, "\n");
      if (preserveSourceLines) {
        text = text
          .replace(/[ \t]*\n(?:[ \t]*\n)+[ \t]*/g, "\n\n")
          .replace(/^[ \t]*\n+/, "")
          .replace(/\n+[ \t]*$/, "");
      } else {
        text = text.replace(/\s+/g, " ");
      }
      node.nodeValue = text;
    });

    const breaks = Array.from(lyrics.querySelectorAll("br"));
    let breakRun = 0;
    breaks.forEach(br => {
      let previous = br.previousSibling;
      while (previous && previous.nodeType === Node.TEXT_NODE && !previous.textContent.trim()) {
        previous = previous.previousSibling;
      }
      breakRun = previous && previous.nodeName === "BR" ? breakRun + 1 : 1;
      if (breakRun > 2) br.remove();
    });
  }

  function setupLyricFeatures(song) {
    const panel = document.querySelector(".lyric-panel");
    if (!panel || !song) return;
    const title = panel.querySelector("h1");
    const actions = document.createElement("div");
    actions.className = "lyric-tools";
    actions.setAttribute("aria-label", "Song tools");
    actions.append(favoriteButton(song));
    const size = document.createElement("div");
    size.className = "text-size-controls";
    size.setAttribute("aria-label", "Lyric text size");
    const sizeLabel = document.createElement("span");
    sizeLabel.textContent = "Text size";
    const smaller = document.createElement("button");
    smaller.type = "button"; smaller.textContent = "A−"; smaller.setAttribute("aria-label", "Decrease lyric text size");
    const reset = document.createElement("button");
    reset.type = "button"; reset.textContent = "A"; reset.setAttribute("aria-label", "Reset lyric text size");
    const larger = document.createElement("button");
    larger.type = "button"; larger.textContent = "A+"; larger.setAttribute("aria-label", "Increase lyric text size");
    let fontSize = 1.08;
    const applySize = () => panel.style.setProperty("--lyric-size", `${fontSize}rem`);
    smaller.addEventListener("click", () => { fontSize = Math.max(0.9, fontSize - 0.1); applySize(); });
    reset.addEventListener("click", () => { fontSize = 1.08; applySize(); });
    larger.addEventListener("click", () => { fontSize = Math.min(1.8, fontSize + 0.1); applySize(); });
    size.append(sizeLabel, smaller, reset, larger);
    actions.append(size);

    const copyLyrics = document.createElement("button");
    copyLyrics.type = "button"; copyLyrics.className = "button secondary"; copyLyrics.textContent = "Copy lyrics";
    copyLyrics.addEventListener("click", async () => {
      const clone = panel.cloneNode(true);
      clone.querySelectorAll(".lyric-tools,.song-navigation,.song-status").forEach(item => item.remove());
      clone.querySelector("h1")?.remove();
      const success = await copyText(clone.innerText || clone.textContent || "");
      setStatus(success ? "Lyrics copied to clipboard." : "Copy was unavailable in this browser.");
    });
    const share = document.createElement("button");
    share.type = "button"; share.className = "button secondary";
    share.textContent = navigator.share ? "Share song" : "Copy song link";
    share.addEventListener("click", () => shareSong(song));
    actions.append(copyLyrics, share);
    if (title) panel.insertBefore(actions, title); else panel.prepend(actions);

    const index = songs.indexOf(song);
    const navigation = document.createElement("nav");
    navigation.className = "song-navigation";
    navigation.setAttribute("aria-label", "Song navigation");
    if (index > 0) {
      const previous = document.createElement("a"); previous.className = "button secondary"; previous.href = resolveHref(songs[index - 1]); previous.textContent = `← ${songs[index - 1].title}`; navigation.append(previous);
    } else {
      const spacer = document.createElement("span"); navigation.append(spacer);
    }
    if (index < songs.length - 1) {
      const next = document.createElement("a"); next.className = "button"; next.href = resolveHref(songs[index + 1]); next.textContent = `${songs[index + 1].title} →`; navigation.append(next);
    }
    panel.append(navigation);
  }

  function boot() {
    const lyricPanel = document.querySelector(".lyric-panel");
    if (lyricPanel) {
      document.body.classList.add("song-page");
      compactLyricsForDisplay(lyricPanel);
    }

    const theme = storage.get(keys.theme, "light");
    document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
    renderThemeButton();

    if (songForLocation) {
      const position = recent.indexOf(songForLocation.href);
      if (position !== -1) recent.splice(position, 1);
      recent.unshift(songForLocation.href);
      recent.splice(5);
      saveRecent();
      setupLyricFeatures(songForLocation);
    }

    const searchForm = document.getElementById("songSearchForm");
    const search = document.getElementById("songSearch");
    const category = document.getElementById("categoryFilter");
    const favoritesFilter = document.getElementById("favoritesOnly");
    if (searchForm) searchForm.addEventListener("submit", event => { event.preventDefault(); renderCatalog(); });
    if (search) search.addEventListener("input", renderCatalog);
    if (category) category.addEventListener("change", renderCatalog);
    if (favoritesFilter) favoritesFilter.addEventListener("click", () => {
      const active = favoritesFilter.getAttribute("aria-pressed") !== "true";
      favoritesFilter.setAttribute("aria-pressed", String(active));
      favoritesFilter.classList.toggle("active", active);
      favoritesFilter.textContent = active ? "♥ Showing favourites" : "♡ Favourites only";
      renderCatalog();
    });
    renderCatalog();
    renderRecent();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
