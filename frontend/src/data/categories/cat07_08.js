// Categories 7 & 8: Shopping Conversations (50) and Office Conversations (50)

const s = (id, subtopic, level, en, te, pronunciation, example, grammarTip) => ({
  id,
  subtopic,
  level,
  en,
  te,
  pronunciation,
  example,
  grammarTip,
});

export const SHOPPING_CONVERSATIONS_CATEGORY = {
  id: 'shopping-conversations',
  name: 'Shopping Conversations',
  badge: 'Markets & Malls',
  description:
    'Practical shopping English for supermarkets, bargaining, buying clothes & groceries, UPI payments, and returning items.',
  sentences: [
    // Shopping at a Supermarket (1-5)
    s('shop-01', 'Shopping at a Supermarket', 'Beginner', 'Excuse me, where can I find a shopping trolley?', 'క్షమించండి, షాపింగ్ ట్రాలీ ఎక్కడ దొరుకుతుంది?', 'eks-KYOOZ mi, wer kan ai faind a SHO-ping TRO-li?', 'Entering a supermarket.', '"Where can I find..." is polite and direct.'),
    s('shop-02', 'Shopping at a Supermarket', 'Beginner', 'Is there a buy-one-get-one offer on biscuits?', 'బిస్కెట్లపై బై-వన్-గెట్-వన్ ఆఫర్ ఉందా?', 'iz der a bai-wan-get-wan O-far on BIS-kits?', 'Checking supermarket deals.', '"Is there + singular noun" asks about availability.'),
    s('shop-03', 'Shopping at a Supermarket', 'Beginner', 'Which billing counter accepts UPI payments?', 'ఏ బిల్లింగ్ కౌంటర్‌లో UPI చెల్లింపులు తీసుకుంటారు?', 'wich BI-ling KAUN-tar ak-SEPTS yoo-pee-ai PEI-ments?', 'Near the checkout area.', '"Which + noun" asks to identify a specific counter.'),
    s('shop-04', 'Shopping at a Supermarket', 'Intermediate', 'Could you check the expiry date on this milk packet?', 'దయచేసి ఈ పాల ప్యాకెట్‌పై ఎక్స్‌పైరీ తేదీని చూస్తారా?', 'kud yu chek di eks-PAI-ri deit on dis milk PA-ket?', 'Checking product freshness.', '"On this packet" uses preposition "on" for printed labels.'),
    s('shop-05', 'Shopping at a Supermarket', 'Intermediate', 'I do not need a carry bag; I brought my own cloth bag.', 'నాకు క్యారీ బ్యాగ్ అవసరం లేదు; నేను నా సొంత గుడ్డ సంచి తెచ్చుకున్నాను.', 'ai du not need a KA-ri bag; ai brot mai on kloth bag.', 'At the billing counter.', '"Brought" is the past tense of "bring".'),

    // Asking for Prices (6-10)
    s('shop-06', 'Asking for Prices', 'Beginner', 'How much does this water bottle cost?', 'ఈ వాటర్ బాటిల్ ధర ఎంత?', 'hau mach daz dis WA-tar BO-tal kost?', 'Asking the price of an item.', '"How much does + singular item + cost?"'),
    s('shop-07', 'Asking for Prices', 'Beginner', 'How much are these mangoes per kilogram?', 'ఈ మామిడిపండ్లు కిలో ఎంత?', 'hau mach ar deez MANG-goz par KI-lo-gram?', 'At a fruit stall.', 'Use "are these" for plural items like "mangoes".'),
    s('shop-08', 'Asking for Prices', 'Intermediate', 'Does this price include GST, or is tax extra?', 'ఈ ధరలో GST కలిసి ఉందా, లేక పన్ను అదనమా?', 'daz dis prais in-KLOOD jee-es-tee, or iz taks EKS-tra?', 'Checking final bill price.', '"Include" takes the object directly without "with".'),
    s('shop-09', 'Asking for Prices', 'Intermediate', 'Why is this brand more expensive than the other one?', 'ఆ బ్రాండ్ కంటే ఈ బ్రాండ్ ఎందుకు ఖరీదుగా ఉంది?', 'wai iz dis brand mor eks-PEN-siv dan di A-dar wan?', 'Comparing two products.', 'Comparative of long adjectives uses "more + adjective + than".'),
    s('shop-10', 'Asking for Prices', 'Advanced', 'Could you give me an itemized estimate before we proceed?', 'మనం ముందుకు వెళ్ళే ముందు ప్రతి వస్తువు ధరతో కూడిన అంచనా ఇవ్వగలరా?', 'kud yu giv mi an AI-ta-maizd ES-ti-mat bi-FOR wi pra-SEED?', 'Buying electronics or appliances.', '"Itemized estimate" means a list showing each item’s price.'),

    // Bargaining (11-15)
    s('shop-11', 'Bargaining', 'Beginner', 'That is a bit expensive; can you reduce the price?', 'అది కొంచెం ఖరీదుగా ఉంది; ధర తగ్గించగలరా?', 'dat iz a bit eks-PEN-siv; kan yu ri-DYOOS da prais?', 'Polite bargaining at a local market.', '"A bit expensive" sounds softer than "too costly".'),
    s('shop-12', 'Bargaining', 'Beginner', 'I am a regular customer; please give me a fair rate.', 'నేను రెగ్యులర్ కస్టమర్‌ని; దయచేసి సరైన ధర వేయండి.', 'ai am a RE-gyu-lar KAS-ta-mar; pleez giv mi a fer reit.', 'Friendly negotiation.', '"Fair rate" means a reasonable price.'),
    s('shop-13', 'Bargaining', 'Intermediate', 'If I buy two shirts, what is your best price?', 'నేను రెండు షర్టులు కొంటే, మీరు ఇచ్చే బెస్ట్ ప్రైస్ ఎంత?', 'if ai bai too sharts, wat iz yor best prais?', 'Asking for a bundle deal.', 'First conditional "If I buy..., what is...".'),
    s('shop-14', 'Bargaining', 'Intermediate', 'Let us settle at five hundred rupees for both.', 'రెండింటికీ కలిసి ఐదు వందల రూపాయలకు కుదుర్చుకుందాం.', 'let as SE-tal at faiv HAN-dred ru-PEEZ for both.', 'Agreeing on a final price.', '"Settle at + price" means agree on an amount.'),
    s('shop-15', 'Bargaining', 'Advanced', 'The exact same item is available online for much less.', 'అదే వస్తువు ఆన్‌లైన్‌లో చాలా తక్కువ ధరకే దొరుకుతోంది.', 'di eg-ZAKT seim AI-tem iz a-VEI-la-bal ON-lain for mach les.', 'Comparing online vs. store price.', '"Much less" modifies uncountable price.'),

    // Buying Clothes (16-20)
    s('shop-16', 'Buying Clothes', 'Beginner', 'Do you have this kurta in medium size?', 'ఈ కుర్తాలో మీడియం సైజు ఉందా?', 'du yu hav dis KUR-ta in MEE-di-yam saiz?', 'Asking a salesperson.', 'Use "in + size/color" ("in medium size", "in blue").'),
    s('shop-17', 'Buying Clothes', 'Beginner', 'Where is the trial room to check the fitting?', 'ఫిట్టింగ్ చూసుకోవడానికి ట్రయల్ రూమ్ ఎక్కడ ఉంది?', 'wer iz da TRAI-yal room tu chek da FI-ting?', 'Before buying jeans or a shirt.', 'Infinitive "to check" shows purpose.'),
    s('shop-18', 'Buying Clothes', 'Intermediate', 'This shirt feels slightly tight around the shoulders.', 'ఈ షర్ట్ భుజాల దగ్గర కొంచెం టైట్‌గా ఉంది.', 'dis shart feelz SLAIT-li tait a-RAUND da SHOL-darz.', 'Explaining why a size does not fit.', 'Linking verb "feels" + adjective "tight".'),
    s('shop-19', 'Buying Clothes', 'Intermediate', 'Is the fabric pure cotton, and will the color fade?', 'ఈ వస్త్రం స్వచ్ఛమైన కాటనేనా, మరియు రంగు పోతుందా?', 'iz da FA-brik pyur KO-tan, and wil da KA-lar feid?', 'Checking clothing quality.', '"Fade" means lose color after washing.'),
    s('shop-20', 'Buying Clothes', 'Advanced', 'Could you show me something in pastel shades for a formal event?', 'ఫార్మల్ ఫంక్షన్ కోసం లేత రంగుల్లో ఏదైనా చూపించగలరా?', 'kud yu sho mi SAM-thing in PAS-tal sheidz for a FOR-mal i-VENT?', 'Asking for style recommendations.', '"Something in + color/style" is natural retail English.'),

    // Buying Groceries (21-25)
    s('shop-21', 'Buying Groceries', 'Beginner', 'Please give me half a kilo of fresh tomatoes.', 'దయచేసి అర కిలో తాజా టమోటాలు ఇవ్వండి.', 'pleez giv mi haf a KI-lo of fresh ta-MA-toz.', 'At the vegetable market.', '"Half a kilo" (not "half kilo" in formal English).'),
    s('shop-22', 'Buying Groceries', 'Beginner', 'Are these bananas ripe enough to eat today?', 'ఈ అరటిపండ్లు ఈరోజు తినడానికి సరిగ్గా పండాయా?', 'ar deez ba-NA-naz raip i-NAF tu eet tu-DEI?', 'Checking fruit ripeness.', '"Adjective + enough + to + verb" ("ripe enough to eat").'),
    s('shop-23', 'Buying Groceries', 'Intermediate', 'Please pack the eggs separately so they do not break.', 'గుడ్లు పగిలిపోకుండా దయచేసి వాటిని విడిగా ప్యాక్ చేయండి.', 'pleez pak di egz SE-pa-ret-li so dei du not breik.', 'Packing fragile groceries.', '"So (that) they do not..." explains the purpose.'),
    s('shop-24', 'Buying Groceries', 'Intermediate', 'Do you deliver groceries to our apartment if we order by phone?', 'ఫోన్ ద్వారా ఆర్డర్ చేస్తే మా అపార్ట్‌మెంట్‌కు సరుకులు డెలివరీ చేస్తారా?', 'du yu di-LI-var GRO-sa-riz tu au-war a-PART-ment if wi OR-dar bai fon?', 'Asking a local kirana store.', '"Order by phone" uses preposition "by".'),
    s('shop-25', 'Buying Groceries', 'Advanced', 'I prefer locally grown organic vegetables whenever available.', 'అందుబాటులో ఉన్నప్పుడల్లా స్థానికంగా పండించిన ఆర్గానిక్ కూరగాయలనే నేను ఇష్టపడతాను.', 'ai pri-FAR LO-ka-li gron or-GA-nik VEJ-ta-balz we-NE-var a-VEI-la-bal.', 'Expressing grocery preference.', 'Adverb "locally" modifies past participle "grown".'),

    // Asking for Discounts (26-30)
    s('shop-26', 'Asking for Discounts', 'Beginner', 'Is there any student discount on laptops?', 'ల్యాప్‌టాప్‌లపై విద్యార్థులకు ఏదైనా డిస్కౌంట్ ఉందా?', 'iz der E-ni STYOO-dent DIS-kaunt on LAP-tops?', 'At an electronics store.', 'Use preposition "on" with discounts ("discount on laptops").'),
    s('shop-27', 'Asking for Discounts', 'Beginner', 'What is the percentage of discount on this jacket?', 'ఈ జాకెట్‌పై ఎంత శాతం డిస్కౌంట్ ఉంది?', 'wat iz da par-SEN-tij of DIS-kaunt on dis JA-ket?', 'Checking sale tags.', '"Percentage of + noun".'),
    s('shop-28', 'Asking for Discounts', 'Intermediate', 'Are there any bank card cashback offers available today?', 'ఈరోజు ఏదైనా బ్యాంక్ కార్డ్ క్యాష్‌బ్యాక్ ఆఫర్లు ఉన్నాయా?', 'ar der E-ni bank kard KASH-bak O-farz a-VEI-la-bal tu-DEI?', 'Checking card offers.', 'Plural "offers" takes "Are there".'),
    s('shop-29', 'Asking for Discounts', 'Intermediate', 'If I pay in full by cash, can you offer an extra discount?', 'నేను పూర్తి డబ్బులు నగదుగా చెల్లిస్తే, అదనపు డిస్కౌంట్ ఇవ్వగలరా?', 'if ai pei in ful bai kash, kan yu O-far an EKS-tra DIS-kaunt?', 'Negotiating a cash discount.', '"Pay in full" means pay 100% at once.'),
    s('shop-30', 'Asking for Discounts', 'Advanced', 'Could you waive the delivery charge since my order exceeds two thousand rupees?', 'నా ఆర్డర్ రెండు వేల రూపాయలు దాటినందున డెలివరీ ఛార్జీని మినహాయించగలరా?', 'kud yu weiv da di-LI-va-ri charj sins mai OR-dar ek-SEEDZ too THAU-zand ru-PEEZ?', 'Requesting a fee waiver.', '"Waive" means remove a fee or charge.'),

    // Payment Conversations (31-35)
    s('shop-31', 'Payment Conversations', 'Beginner', 'Can I scan the QR code and pay via PhonePe?', 'నేను QR కోడ్ స్కాన్ చేసి PhonePe ద్వారా చెల్లించవచ్చా?', 'kan ai skan da kyoo-ar kod and pei VAI-ya fon-pei?', 'At any Indian shop counter.', '"Pay via + app/method".'),
    s('shop-32', 'Payment Conversations', 'Beginner', 'Please give me the printed bill and change.', 'దయచేసి ప్రింటెడ్ బిల్లు మరియు చిల్లర ఇవ్వండి.', 'pleez giv mi da PRIN-ted bil and cheinj.', 'After paying with cash.', '"Change" (uncountable) means remaining coins/notes.'),
    s('shop-33', 'Payment Conversations', 'Intermediate', 'The payment is showing pending on my app; let me wait ten seconds.', 'నా యాప్‌లో పేమెంట్ పెండింగ్ అని చూపిస్తోంది; పది సెకన్లు ఆగుదాం.', 'da PEI-ment iz SHO-ing PEN-ding on mai ap; let mi weit ten SE-kandz.', 'Handling slow UPI network.', 'Present continuous "is showing" describes live screen status.'),
    s('shop-34', 'Payment Conversations', 'Intermediate', 'Do you accept international debit cards here?', 'ఇక్కడ ఇంటర్నేషనల్ డెబిట్ కార్డులు అంగీకరిస్తారా?', 'du yu ak-SEPT in-tar-NA-sha-nal DE-bit kardz hir?', 'Checking card compatibility.', '"Accept" is used for payment methods.'),
    s('shop-35', 'Payment Conversations', 'Advanced', 'The amount was debited from my account, yet the transaction failed.', 'నా ఖాతా నుండి డబ్బులు కట్ అయ్యాయి, కానీ లావాదేవీ విఫలమైంది.', 'di a-MAUNT waz DE-bi-ted fram mai a-KAUNT, yet da tran-ZAK-shan feild.', 'Reporting a failed digital payment.', '"Yet" connects two surprising contrasting facts.'),

    // Returning Products (36-40)
    s('shop-36', 'Returning Products', 'Beginner', 'I would like to exchange this shirt for a larger size.', 'నేను ఈ షర్ట్‌ను పెద్ద సైజుతో మార్చుకోవాలనుకుంటున్నాను.', 'ai wud laik tu eks-CHEINJ dis shart for a LAR-jar saiz.', 'At the customer service desk.', '"Exchange X for Y" uses preposition "for".'),
    s('shop-37', 'Returning Products', 'Beginner', 'Here is the original bill and the price tag is intact.', 'ఇదిగో ఒరిజినల్ బిల్లు, ధర ట్యాగ్ కూడా అలాగే ఉంది.', 'hir iz di o-RI-ji-nal bil and da prais tag iz in-TAKT.', 'Showing proof for return.', '"Intact" means undamaged and still attached.'),
    s('shop-38', 'Returning Products', 'Intermediate', 'This headphones set is defective; the left side is not working.', 'ఈ హెడ్‌ఫోన్స్ లోపభూయిష్టంగా ఉన్నాయి; ఎడమ వైపు పనిచేయడం లేదు.', 'dis HED-fonz set iz di-FEK-tiv; da left said iz not WAR-king.', 'Returning a faulty gadget.', '"Defective" means having a manufacturing fault.'),
    s('shop-39', 'Returning Products', 'Intermediate', 'What is your return and refund policy within seven days?', 'ఏడు రోజులలోపు మీ రిటర్న్ మరియు రీఫండ్ పాలసీ ఏమిటి?', 'wat iz yor ri-TARN and REE-fand PO-li-si wi-DIN SE-van deiz?', 'Before buying a product.', '"Within seven days" means inside the 7-day window.'),
    s('shop-40', 'Returning Products', 'Advanced', 'Could you process the refund back to my original payment method?', 'దయచేసి రీఫండ్‌ను నా అసలు చెల్లింపు పద్ధతికే తిరిగి పంపగలరా?', 'kud yu PRO-ses da REE-fand bak tu mai o-RI-ji-nal PEI-ment ME-thad?', 'Requesting money back.', '"Process the refund" is standard customer-care phrasing.'),

    // Asking for Directions in a Shop (41-45)
    s('shop-41', 'Asking for Directions in a Shop', 'Beginner', 'Excuse me, which aisle has cooking oil and rice?', 'క్షమించండి, వంట నూనె మరియు బియ్యం ఏ వరుసలో ఉంటాయి?', 'eks-KYOOZ mi, wich ail haz KU-king oil and rais?', 'Inside a large grocery store.', 'Silent "s" in "aisle" (pronounced "ail").'),
    s('shop-42', 'Asking for Directions in a Shop', 'Beginner', 'Is the footwear section on the second floor?', 'ఫుట్‌వేర్ విభాగం రెండవ అంతస్తులో ఉందా?', 'iz da FUT-wer SEK-shan on da SE-kand flor?', 'Inside a multi-floor mall store.', 'Always use "on" with floors ("on the second floor").'),
    s('shop-43', 'Asking for Directions in a Shop', 'Intermediate', 'Where can I find the customer care and gift-wrapping counter?', 'కస్టమర్ కేర్ మరియు గిఫ్ట్-ర్యాపింగ్ కౌంటర్ ఎక్కడ ఉంటుంది?', 'wer kan ai faind da KAS-ta-mar ker and gift-RA-ping KAUN-tar?', 'In a department store.', 'Silent "w" in "wrapping" (pronounced "RA-ping").'),
    s('shop-44', 'Asking for Directions in a Shop', 'Intermediate', 'Could you direct me to the men’s ethnic wear section?', 'మెన్స్ ఎత్నిక్ వేర్ విభాగానికి దారి చూపించగలరా?', 'kud yu dai-REKT mi tu da menz ETH-nik wer SEK-shan?', 'Looking for traditional wear.', '"Direct me to..." is polite and formal.'),
    s('shop-45', 'Asking for Directions in a Shop', 'Advanced', 'Is there an elevator nearby for senior citizens?', 'సీనియర్ సిటిజన్ల కోసం దగ్గరలో ఎక్కడైనా లిఫ్ట్ ఉందా?', 'iz der an E-li-vei-tar NIR-bai for SEE-ni-yar SI-ti-zanz?', 'Helping grandparents in a mall.', '"Nearby" acts as an adverb here.'),

    // Customer and Shopkeeper (46-50)
    s('shop-46', 'Customer and Shopkeeper', 'Beginner', 'Hello brother, how can I help you today?', 'నమస్తే బ్రదర్, ఈరోజు మీకు ఏమి కావాలి?', 'ha-LO BRA-dar, hau kan ai help yu tu-DEI?', 'Shopkeeper greeting a customer.', 'Polite service opener.'),
    s('shop-47', 'Customer and Shopkeeper', 'Beginner', 'I am just looking around right now, thank you.', 'నేను ప్రస్తుతం కేవలం చూస్తున్నాను, ధన్యవాదాలు.', 'ai am jast LU-king a-RAUND rait nau, thank yu.', 'When you want to browse without pressure.', '"Looking around" means browsing.'),
    s('shop-48', 'Customer and Shopkeeper', 'Intermediate', 'When will the new stock arrive in your store?', 'మీ షాప్‌లోకి కొత్త స్టాక్ ఎప్పుడు వస్తుంది?', 'wen wil da nyoo stok a-RAIV in yor stor?', 'Asking about out-of-stock items.', '"Arrive" is an intransitive verb.'),
    s('shop-49', 'Customer and Shopkeeper', 'Intermediate', 'Please call me as soon as this model is back in stock.', 'ఈ మోడల్ మళ్ళీ స్టాక్‌లోకి రాగానే దయచేసి నాకు కాల్ చేయండి.', 'pleez kol mi az soon az dis MO-dal iz bak in stok.', 'Leaving your number with a store.', '"As soon as" is followed by present simple for future.'),
    s('shop-50', 'Customer and Shopkeeper', 'Advanced', 'Thank you for the prompt service; I will surely visit again.', 'త్వరితగతిన సేవ అందించినందుకు ధన్యవాదాలు; నేను తప్పకుండా మళ్ళీ వస్తాను.', 'thank yu for da prompt SAR-vis; ai wil SHUR-li VI-zit a-GEN.', 'Appreciating good customer service.', '"Prompt" means quick and attentive.'),
  ],
  dialogues: [
    {
      title: 'Buying Clothes at a Store',
      situation: 'Checking size, trial room, and discounts',
      roleA: 'Customer',
      roleB: 'Salesperson',
      lines: [
        { speaker: 'A', en: 'Excuse me, do you have this kurta in medium size?', te: 'క్షమించండి, ఈ కుర్తాలో మీడియం సైజు ఉందా?' },
        { speaker: 'B', en: 'Yes, we do! The trial room is right at the end of this aisle.', te: 'అవును ఉంది! ట్రయల్ రూమ్ ఈ వరుస చివర్లో ఉంది.' },
        { speaker: 'A', en: 'Thank you. Also, is there any discount on this piece?', te: 'ధన్యవాదాలు. అలాగే, దీనిపై ఏదైనా డిస్కౌంట్ ఉందా?' },
        { speaker: 'B', en: 'Yes, there is a twenty percent festive discount today.', te: 'అవును, ఈరోజు ఇరవై శాతం పండుగ డిస్కౌంట్ ఉంది.' },
      ],
    },
    {
      title: 'Returning a Defective Item',
      situation: 'At the customer care counter',
      roleA: 'Customer',
      roleB: 'Support Staff',
      lines: [
        { speaker: 'A', en: 'Hi, I bought these headphones yesterday, but the left side is not working.', te: 'హాయ్, నేను నిన్న ఈ హెడ్‌ఫోన్స్ కొన్నాను, కానీ ఎడమ వైపు పనిచేయడం లేదు.' },
        { speaker: 'B', en: 'I am sorry for the inconvenience. Do you have the original bill?', te: 'అసౌకర్యానికి క్షమించండి. మీ దగ్గర ఒరిజినల్ బిల్లు ఉందా?' },
        { speaker: 'A', en: 'Yes, here is the bill and the box is intact.', te: 'అవును, ఇదిగో బిల్లు మరియు బాక్స్ కూడా అలాగే ఉంది.' },
        { speaker: 'B', en: 'Great, we can exchange it immediately or process a full refund.', te: 'సరే, మేము దాన్ని వెంటనే మార్చి ఇస్తాము లేదా పూర్తి రీఫండ్ ప్రాసెస్ చేస్తాము.' },
      ],
    },
    {
      title: 'Bargaining at a Local Market',
      situation: 'Negotiating a fair price politely',
      roleA: 'Buyer',
      roleB: 'Shopkeeper',
      lines: [
        { speaker: 'A', en: 'How much does this cotton shirt cost?', te: 'ఈ కాటన్ షర్ట్ ధర ఎంత?' },
        { speaker: 'B', en: 'It is three hundred and fifty rupees, sir.', te: 'ఇది మూడు వందల యాభై రూపాయలు సార్.' },
        { speaker: 'A', en: 'That is a bit expensive; if I buy two shirts, what is your best price?', te: 'అది కొంచెం ఖరీదుగా ఉంది; నేను రెండు షర్టులు కొంటే, మీ బెస్ట్ ప్రైస్ ఎంత?' },
        { speaker: 'B', en: 'Okay, I am giving you a fair rate—let us settle at six hundred for both.', te: 'సరే, మీకు సరైన ధర వేస్తున్నాను—రెండింటికీ కలిపి ఆరు వందలకు తీసుకోండి.' },
      ],
    },
    {
      title: 'Buying Groceries & Paying via UPI',
      situation: 'At a neighborhood supermarket',
      roleA: 'Customer',
      roleB: 'Cashier',
      lines: [
        { speaker: 'A', en: 'Please give me half a kilo of fresh tomatoes and pack the eggs separately.', te: 'దయచేసి అర కిలో తాజా టమోటాలు ఇవ్వండి మరియు గుడ్లను విడిగా ప్యాక్ చేయండి.' },
        { speaker: 'B', en: 'Sure! Do you need a carry bag?', te: 'తప్పకుండా! మీకు క్యారీ బ్యాగ్ కావాలా?' },
        { speaker: 'A', en: 'No, I brought my own cloth bag. Can I scan the QR code and pay via PhonePe?', te: 'వద్దు, నేను నా సొంత గుడ్డ సంచి తెచ్చుకున్నాను. నేను QR కోడ్ స్కాన్ చేసి PhonePe ద్వారా చెల్లించవచ్చా?' },
        { speaker: 'B', en: 'Yes, please scan here. Here is your printed bill!', te: 'అవును, ఇక్కడ స్కాన్ చేయండి. ఇదిగో మీ ప్రింటెడ్ బిల్లు!' },
      ],
    },
    {
      title: 'Asking for Directions in a Mall',
      situation: 'Finding sections inside a store',
      roleA: 'Shopper',
      roleB: 'Staff',
      lines: [
        { speaker: 'A', en: 'Excuse me, which aisle has cooking oil and rice?', te: 'క్షమించండి, వంట నూనె మరియు బియ్యం ఏ వరుసలో ఉంటాయి?' },
        { speaker: 'B', en: 'They are in Aisle 4, right next to the dairy section.', te: 'అవి 4వ వరుసలో, డెయిరీ విభాగం పక్కనే ఉన్నాయి.' },
        { speaker: 'A', en: 'And is the footwear section on the second floor?', te: 'మరియు ఫుట్‌వేర్ విభాగం రెండవ అంతస్తులో ఉందా?' },
        { speaker: 'B', en: 'Yes, and there is an elevator right around the corner.', te: 'అవును, మూల తిరగగానే లిఫ్ట్ కూడా ఉంది.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Bargain', te: 'బేరం ఆడటం', pronunciation: 'BAR-gin', example: 'Learn to bargain politely.' },
    { word: 'Discount', te: 'రాయితీ / డిస్కౌంట్', pronunciation: 'DIS-kaunt', example: 'Is there a student discount?' },
    { word: 'Defective', te: 'లోపభూయిష్టమైన', pronunciation: 'di-FEK-tiv', example: 'This charger is defective.' },
    { word: 'Refund', te: 'వాపసు డబ్బు', pronunciation: 'REE-fand', example: 'Request a refund to your account.' },
    { word: 'Exchange', te: 'మార్పిడి చేయడం', pronunciation: 'eks-CHEINJ', example: 'Exchange it for a larger size.' },
    { word: 'Intact', te: 'చెక్కుచెదరకుండా', pronunciation: 'in-TAKT', example: 'Keep the price tag intact.' },
    { word: 'Aisle', te: 'దుకాణంలోని వరుస', pronunciation: 'ail', example: 'Rice is in the third aisle.' },
    { word: 'Expiry date', te: 'గడువు ముగిసే తేదీ', pronunciation: 'eks-PAI-ri deit', example: 'Always check the expiry date.' },
    { word: 'Waive', te: 'రుసుమును రద్దు చేయడం', pronunciation: 'weiv', example: 'They waived the delivery fee.' },
    { word: 'Prompt', te: 'త్వరితగతిన / వెంటనే', pronunciation: 'prompt', example: 'Thank you for the prompt service.' },
  ],
  quiz: [
    {
      question: 'How is "aisle" pronounced in a supermarket?',
      options: ['ais-le', 'ail', 'iz-le', 'a-sil'],
      correctIndex: 1,
      explanation: 'The "s" in "aisle" is silent, so it is pronounced "ail".',
    },
    {
      question: 'Which preposition is used for building floors?',
      options: ['in the second floor', 'on the second floor', 'at the second floor', 'by the second floor'],
      correctIndex: 1,
      explanation: 'Always use "on" with floors ("on the second floor").',
    },
    {
      question: 'Choose the correct sentence:',
      options: ['Does this price include with tax?', 'Does this price include tax?', 'Does this price includes tax?', 'Is this price include tax?'],
      correctIndex: 1,
      explanation: '"Include" takes the object directly without "with", and "Does" takes base verb "include".',
    },
    {
      question: 'What does "I am just looking around" mean?',
      options: ['I am lost', 'I am browsing without needing help yet', 'I want to complain', 'I am leaving now'],
      correctIndex: 1,
      explanation: 'It is a polite way to tell a salesperson you are just browsing.',
    },
    {
      question: 'Which word means "remove a fee or charge"?',
      options: ['Wave', 'Waive', 'Weave', 'Wait'],
      correctIndex: 1,
      explanation: '"Waive" means to cancel or not enforce a fee.',
    },
  ],
};

export const OFFICE_CONVERSATIONS_CATEGORY = {
  id: 'office-conversations',
  name: 'Office Conversations',
  badge: 'Workplace',
  description:
    'Professional workplace English for your first day, talking with your manager, leave requests, meetings, and daily updates.',
  sentences: [
    // First Day at Office (1-5)
    s('office-01', 'First Day at Office', 'Beginner', 'Good morning! Today is my first day in the team.', 'శుభోదయం! ఈ టీమ్‌లో ఈరోజు నా మొదటి రోజు.', 'gud MOR-ning! tu-DEI iz mai furst dei in da teem.', 'Introducing yourself at onboarding.', 'Simple, warm opener on day one.'),
    s('office-02', 'First Day at Office', 'Beginner', 'Could you please show me where my workstation is?', 'దయచేసి నా వర్క్‌స్టేషన్ ఎక్కడ ఉందో చూపించగలరా?', 'kud yu pleez sho mi wer mai WARK-stei-shan iz?', 'Asking HR or a buddy.', 'Indirect question keeps "is" at the end.'),
    s('office-03', 'First Day at Office', 'Intermediate', 'I am excited to learn the workflow and contribute to the team.', 'వర్క్‌ఫ్లో నేర్చుకుని టీమ్‌కు నా వంతు సహకారం అందించడానికి నేను ఉత్సాహంగా ఉన్నాను.', 'ai am ek-SAI-ted tu larn da WARK-flo and kan-TRI-byoot tu da teem.', 'First team introduction.', '"Contribute to + noun" always uses "to".'),
    s('office-04', 'First Day at Office', 'Intermediate', 'Has my official email ID been activated yet?', 'నా ఆఫీషియల్ ఇమెయిల్ ఐడి యాక్టివేట్ అయిందా?', 'haz mai o-FI-shal EE-meil ai-dee bin AK-ti-vei-ted yet?', 'Checking IT setup.', 'Present perfect passive: "Has ... been activated".'),
    s('office-05', 'First Day at Office', 'Advanced', 'I would love to shadow a senior teammate to understand the process faster.', 'ప్రక్రియను వేగంగా అర్థం చేసుకోవడానికి సీనియర్ సహోద్యోగితో కలిసి పనిచేయాలనుకుంటున్నాను.', 'ai wud lav tu SHA-do a SEE-ni-yar TEEM-meit tu an-dar-STAND da PRO-ses FAS-tar.', 'Proactive onboarding request.', '"Shadow someone" means observe how an experienced colleague works.'),

    // Talking with Manager (6-10)
    s('office-06', 'Talking with Manager', 'Beginner', 'Good morning, sir. Do you have a minute to discuss this task?', 'శుభోదయం సార్. ఈ పని గురించి మాట్లాడటానికి మీకు ఒక నిమిషం సమయం ఉందా?', 'gud MOR-ning, sar. du yu hav a MI-nit tu dis-KAS dis task?', 'Approaching your manager politely.', '"Do you have a minute?" respects their time.'),
    s('office-07', 'Talking with Manager', 'Intermediate', 'I have completed the priority task and sent it for your review.', 'నేను ముఖ్యమైన పనిని పూర్తి చేసి మీ సమీక్ష కోసం పంపాను.', 'ai hav kam-PLEE-ted da prai-O-ri-ti task and sent it for yor ri-VYOO.', 'Updating your manager.', '"For your review" is crisp and professional.'),
    s('office-08', 'Talking with Manager', 'Intermediate', 'Could you clarify which deliverable I should prioritize first?', 'ముందుగా ఏ పనికి ప్రాధాన్యత ఇవ్వాలో దయచేసి స్పష్టం చేయగలరా?', 'kud yu KLA-ri-fai wich di-LI-va-ra-bal ai shud prai-O-ri-taiz furst?', 'Managing multiple tasks.', '"Prioritize" means decide what is most urgent.'),
    s('office-09', 'Talking with Manager', 'Advanced', 'We are facing a minor blocker; here are two possible solutions.', 'మాకు ఒక చిన్న అడ్డంకి ఎదురైంది; దానికి రెండు పరిష్కారాలు ఇక్కడ ఉన్నాయి.', 'wi ar FEI-sing a MAI-nar BLO-kar; hir ar too PO-si-bal sa-LOO-shanz.', 'Solution-oriented reporting.', '"Blocker" is a common corporate term for an obstacle.'),
    s('office-10', 'Talking with Manager', 'Advanced', 'Thank you for the constructive feedback; I will implement it right away.', 'మీ నిర్మాణాత్మక ఫీడ్‌బ్యాక్‌కు ధన్యవాదాలు; నేను వెంటనే అమలు చేస్తాను.', 'thank yu for da kan-STRAK-tiv FEED-bak; ai wil IM-pli-ment it rait a-WEI.', 'Responding professionally to feedback.', '"Right away" means immediately.'),

    // Talking with Colleagues (11-15)
    s('office-11', 'Talking with Colleagues', 'Beginner', 'Hey, shall we go for lunch together at one PM?', 'హే, మనం ఒంటి గంటకు కలిసి భోజనానికి వెళ్దామా?', 'hei, shal wi go for lanch tu-GE-dar at wan pee-em?', 'Inviting a teammate.', '"Shall we..." is a friendly suggestion.'),
    s('office-12', 'Talking with Colleagues', 'Beginner', 'Have you had your tea break yet?', 'మీరు టీ బ్రేక్ తీసుకున్నారా?', 'hav yu had yor tee breik yet?', 'Casual office chat.', 'Present perfect "Have you had..." for today’s break.'),
    s('office-13', 'Talking with Colleagues', 'Intermediate', 'Thanks a lot for helping me debug that issue!', 'ఆ సమస్యను పరిష్కరించడంలో సహాయం చేసినందుకు చాలా ధన్యవాదాలు!', 'thanks a lot for HEL-ping mi dee-BAG dat I-shoo!', 'Thanking a teammate.', '"Debug" means find and fix an error.'),
    s('office-14', 'Talking with Colleagues', 'Intermediate', 'Let me know once you push the latest code changes.', 'మీరు తాజా కోడ్ మార్పులను అప్‌లోడ్ చేసిన తర్వాత నాకు తెలియజేయండి.', 'let mi no wans yu push da LEI-test kod CHEIN-jez.', 'Team software collaboration.', '"Once" acts as a conjunction meaning "as soon as".'),
    s('office-15', 'Talking with Colleagues', 'Advanced', 'Let us sync up for ten minutes after the stand-up call.', 'స్టాండ్-అప్ కాల్ తర్వాత మనం పది నిమిషాలు కలిసి చర్చిద్దాం.', 'let as singk ap for ten MI-nits AF-tar da STAND-ap kol.', 'Scheduling a quick team chat.', '"Sync up" means have a quick alignment meeting.'),

    // Asking for Leave (16-20)
    s('office-16', 'Asking for Leave', 'Beginner', 'I am unwell today, so I need to take sick leave.', 'ఈరోజు నాకు ఆరోగ్యం బాగాలేదు, కాబట్టి నేను సిక్ లీవ్ తీసుకోవాలి.', 'ai am an-WEL tu-DEI, so ai need tu teik sik leev.', 'Messaging your manager in the morning.', 'Use "take leave" (never "give leave" when you are the employee).'),
    s('office-17', 'Asking for Leave', 'Intermediate', 'I would like to apply for two days of casual leave next week.', 'వచ్చే వారం నేను రెండు రోజులు క్యాజువల్ లీవ్ కోసం దరఖాస్తు చేయాలనుకుంటున్నాను.', 'ai wud laik tu a-PLAI for too deiz of KA-zhu-wal leev nekst week.', 'Planning personal time off.', '"Apply for leave" is the standard phrase.'),
    s('office-18', 'Asking for Leave', 'Intermediate', 'I have handed over my urgent tasks to Ravi during my absence.', 'నేను లేని సమయంలో నా అత్యవసర పనులను రవికి అప్పగించాను.', 'ai hav HAN-ded O-var mai AR-jent tasks tu RA-vi DYOO-ring mai AB-sens.', 'Responsible leave planning.', '"Hand over" means transfer responsibility.'),
    s('office-19', 'Asking for Leave', 'Advanced', 'I will remain reachable on phone in case of any urgent escalation.', 'ఏదైనా అత్యవసర పరిస్థితి వస్తే నేను ఫోన్‌లో అందుబాటులో ఉంటాను.', 'ai wil ri-MEIN REE-cha-bal on fon in keis of E-ni AR-jent es-ka-LEI-shan.', 'Reassuring your manager during leave.', '"In case of + noun" means if something happens.'),
    s('office-20', 'Asking for Leave', 'Advanced', 'Could I work from home tomorrow due to a family commitment?', 'కుటుంబ అవసరం కారణంగా నేను రేపు వర్క్ ఫ్రమ్ హోమ్ చేయవచ్చా?', 'kud ai wark fram hom tu-MO-ro dyoo tu a FA-mi-li ka-MIT-ment?', 'Requesting WFH politely.', '"Due to + noun phrase" gives a formal reason.'),

    // Requesting Permission (21-25)
    s('office-21', 'Requesting Permission', 'Beginner', 'May I leave half an hour early today for a bank visit?', 'బ్యాంకు పని కోసం నేను ఈరోజు అరగంట ముందుగా వెళ్ళవచ్చా?', 'mei ai leev haf an AU-war AR-li tu-DEI for a bank VI-zit?', 'Requesting early exit.', '"Half an hour" (not "a half hour" in Indian English).'),
    s('office-22', 'Requesting Permission', 'Intermediate', 'Is it alright if I take my lunch break a little later today?', 'ఈరోజు నేను భోజన విరామం కొంచెం ఆలస్యంగా తీసుకోవచ్చా?', 'iz it ol-RAIT if ai teik mai lanch breik a LI-tal LEI-tar tu-DEI?', 'Adjusting break timing for a call.', '"Is it alright if..." is polite and respectful.'),
    s('office-23', 'Requesting Permission', 'Intermediate', 'May I use the conference room for a client call at three PM?', 'మధ్యాహ్నం మూడు గంటలకు క్లయింట్ కాల్ కోసం కాన్ఫరెన్స్ రూమ్ వాడుకోవచ్చా?', 'mei ai yooz da KON-fa-rens room for a KLAI-ant kol at three pee-em?', 'Booking a meeting room.', '"For + purpose" explains why you need it.'),
    s('office-24', 'Requesting Permission', 'Advanced', 'With your approval, I would like to attend Friday’s tech webinar.', 'మీ ఆమోదంతో, శుక్రవారం జరిగే టెక్ వెబినార్‌కు హాజరుకావాలనుకుంటున్నాను.', 'with yor a-PROO-val, ai wud laik tu a-TEND FRAI-deiz tek WE-bi-nar.', 'Requesting training time.', '"With your approval" is formal and polished.'),
    s('office-25', 'Requesting Permission', 'Advanced', 'Would it be possible to swap my shift with Kiran this Saturday?', 'ఈ శనివారం నా షిఫ్ట్‌ను కిరణ్‌తో మార్చుకోవడం సాధ్యమవుతుందా?', 'wud it bee PO-si-bal tu swop mai shift with KI-ran dis SA-tar-dei?', 'Requesting shift change.', '"Would it be possible to..." is very polite.'),

    // Attending Meetings (26-30)
    s('office-26', 'Attending Meetings', 'Beginner', 'Good morning everyone! Can you hear me clearly?', 'అందరికీ శుభోదయం! నా మాటలు స్పష్టంగా వినిపిస్తున్నాయా?', 'gud MOR-ning EV-ri-wan! kan yu hir mi KLI-yar-li?', 'Starting a Zoom/Teams call.', 'Always check audio clarity before speaking.'),
    s('office-27', 'Attending Meetings', 'Intermediate', 'Sorry, I was on mute! Let me repeat that.', 'క్షమించండి, నేను మ్యూట్‌లో ఉన్నాను! మళ్ళీ చెబుతాను.', 'SO-ri, ai waz on myoot! let mi ri-PEET dat.', 'Common online meeting moment.', '"On mute" uses preposition "on".'),
    s('office-28', 'Attending Meetings', 'Intermediate', 'Could you please share your screen so we can review the file?', 'మేము ఫైల్ చూడటానికి దయచేసి మీ స్క్రీన్ షేర్ చేయగలరా?', 'kud yu pleez sher yor skreen so wi kan ri-VYOO da fail?', 'During a virtual meeting.', '"So (that) we can..." expresses purpose.'),
    s('office-29', 'Attending Meetings', 'Advanced', 'Let us table that topic for the next meeting to stay on schedule.', 'సమయం పాటించడానికి ఆ అంశాన్ని తదుపరి మీటింగ్‌కు వాయిదా వేద్దాం.', 'let as TEI-bal dat TO-pik for da nekst MEE-ting tu stei on SHED-yool.', 'Keeping a meeting on track.', '"Table a topic" (in business) means postpone it for later.'),
    s('office-30', 'Attending Meetings', 'Advanced', 'I will circulate the minutes of the meeting shortly after this call.', 'ఈ కాల్ తర్వాత త్వరలోనే మీటింగ్ సారాంశాన్ని అందరికీ పంపుతాను.', 'ai wil SAR-kyu-leit da MI-nits of da MEE-ting SHORT-li AF-tar dis kol.', 'Closing a meeting.', '"Minutes of the meeting" (MoM) means official summary notes.'),

    // Reporting Daily Work (31-35)
    s('office-31', 'Reporting Daily Work', 'Beginner', 'Yesterday I completed the login page design.', 'నిన్న నేను లాగిన్ పేజీ డిజైన్ పూర్తి చేశాను.', 'YES-tar-dei ai kam-PLEE-ted da LO-gin peij di-ZAIN.', 'Daily stand-up update.', 'Simple past for yesterday’s finished work.'),
    s('office-32', 'Reporting Daily Work', 'Beginner', 'Today I am working on the dashboard charts.', 'ఈరోజు నేను డ్యాష్‌బోర్డ్ చార్ట్స్‌పై పనిచేస్తున్నాను.', 'tu-DEI ai am WAR-king on da DASH-bord charts.', 'Sharing today’s focus.', '"Work on + task" uses preposition "on".'),
    s('office-33', 'Reporting Daily Work', 'Intermediate', 'The testing phase is eighty percent complete and on track.', 'టెస్టింగ్ దశ ఎనభై శాతం పూర్తయింది మరియు సమయానికి నడుస్తోంది.', 'da TES-ting feiz iz EI-ti par-SENT kam-PLEET and on trak.', 'Status report.', '"On track" means progressing according to schedule.'),
    s('office-34', 'Reporting Daily Work', 'Intermediate', 'I am waiting for approval from the QA team before deployment.', 'డిప్లాయ్‌మెంట్‌కు ముందు QA టీమ్ నుండి ఆమోదం కోసం వేచి ఉన్నాను.', 'ai am WEI-ting for a-PROO-val fram da kyoo-ei teem bi-FOR di-PLOI-ment.', 'Explaining dependency.', '"Wait for + noun" (not "wait + noun").'),
    s('office-35', 'Reporting Daily Work', 'Advanced', 'We resolved three critical bugs and improved page load speed.', 'మేము మూడు ముఖ్యమైన బగ్‌లను పరిష్కరించి పేజీ లోడ్ వేగాన్ని పెంచాము.', 'wi ri-ZOLVD three KRI-ti-kal bagz and im-PROOVD peij lod speed.', 'Sprint summary update.', 'Action verbs ("resolved", "improved") sound impactful.'),

    // Asking for Help (36-40)
    s('office-36', 'Asking for Help', 'Beginner', 'Could you help me understand this Excel formula?', 'ఈ ఎక్సెల్ ఫార్ములాను అర్థం చేసుకోవడానికి నాకు సహాయం చేయగలరా?', 'kud yu help mi an-dar-STAND dis ek-SEL FOR-myu-la?', 'Asking a colleague politely.', '"Help + me + base verb (understand)".'),
    s('office-37', 'Asking for Help', 'Intermediate', 'I am stuck on this error; do you have five minutes?', 'నేను ఈ ఎర్రర్ దగ్గర ఆగిపోయాను; మీకు ఐదు నిమిషాలు సమయం ఉందా?', 'ai am stak on dis E-rar; du yu hav faiv MI-nits?', 'Asking a senior for quick help.', '"Stuck on + problem" is natural workplace English.'),
    s('office-38', 'Asking for Help', 'Intermediate', 'Where can I find the latest template for the monthly report?', 'నెలవారీ రిపోర్ట్ కోసం తాజా టెంప్లేట్ ఎక్కడ దొరుకుతుంది?', 'wer kan ai faind da LEI-test TEM-pleit for da MANTH-li ri-PORT?', 'Finding shared documents.', '"Latest" means most recent.'),
    s('office-39', 'Asking for Help', 'Advanced', 'Would you mind doing a quick peer review before I submit this?', 'నేను దీన్ని సమర్పించే ముందు ఒకసారి పీర్ రివ్యూ చేయగలరా?', 'wud yu maind DOO-ing a kwik pir ri-VYOO bi-FOR ai sab-MIT dis?', 'Asking for quality check.', '"Would you mind + verb-ing" is very polite.'),
    s('office-40', 'Asking for Help', 'Advanced', 'I have tried two approaches already; could you suggest another angle?', 'నేను ఇప్పటికే రెండు పద్ధతులు ప్రయత్నించాను; మరో కోణాన్ని సూచించగలరా?', 'ai hav traid too a-PRO-chez ol-RE-di; kud yu sa-JEST a-NA-dar ANG-gal?', 'Showing effort before asking help.', 'Shows initiative before requesting guidance.'),

    // Professional Phone Calls (41-45)
    s('office-41', 'Professional Phone Calls', 'Beginner', 'Good morning, this is Ananya speaking from SpeakUp Tech.', 'శుభోదయం, నేను స్పీక్‌అప్ టెక్ నుండి అనన్య మాట్లాడుతున్నాను.', 'gud MOR-ning, dis iz a-NAN-ya SPEE-king fram speek-ap tek.', 'Answering an office call.', 'In phone English, always say "This is [Name]" (not "I am [Name]").'),
    s('office-42', 'Professional Phone Calls', 'Intermediate', 'May I put you on hold for a moment while I check the details?', 'వివరాలు చూసేలోపు మిమ్మల్ని ఒక్క క్షణం హోల్డ్‌లో ఉంచవచ్చా?', 'mei ai put yu on hold for a MO-ment wail ai chek da DEE-teilz?', 'Checking info on a call.', '"Put someone on hold" is standard phone etiquette.'),
    s('office-43', 'Professional Phone Calls', 'Intermediate', 'I am calling to follow up on the email I sent yesterday.', 'నిన్న నేను పంపిన ఇమెయిల్ గురించి ఫాలో అప్ చేయడానికి కాల్ చేస్తున్నాను.', 'ai am KO-ling tu FO-lo ap on di EE-meil ai sent YES-tar-dei.', 'Following up politely.', '"Follow up on" means check progress on something.'),
    s('office-44', 'Professional Phone Calls', 'Advanced', 'Let me summarize our action items before we wrap up this call.', 'ఈ కాల్ ముగించే ముందు మనం చేయాల్సిన పనులను సంగ్రహంగా చెబుతాను.', 'let mi SA-ma-raiz au-war AK-shan AI-temz bi-FOR wi rap ap dis kol.', 'Ending a business call clearly.', '"Wrap up" means finish or conclude.'),
    s('office-45', 'Professional Phone Calls', 'Advanced', 'I will send a confirmation email right after we disconnect.', 'మనం కాల్ కట్ చేసిన వెంటనే నేను నిర్ధారణ ఇమెయిల్ పంపుతాను.', 'ai wil send a kon-far-MEI-shan EE-meil rait AF-tar wi dis-ka-NEKT.', 'Confirming next steps.', '"Right after" means immediately following.'),

    // Office Discussions (46-50)
    s('office-46', 'Office Discussions', 'Beginner', 'Let us brainstorm some fresh ideas for this campaign.', 'ఈ ప్రచారం కోసం మనం కొన్ని కొత్త ఆలోచనలు చర్చిద్దాం.', 'let as BREIN-storm sam fresh ai-DEE-yaz for dis kam-PEIN.', 'Team ideation session.', 'Silent "g" in "campaign" (pronounced "kam-PEIN").'),
    s('office-47', 'Office Discussions', 'Intermediate', 'That is a practical suggestion; let us test it this week.', 'అది చాలా ఆచరణాత్మకమైన సూచన; ఈ వారం దాన్ని పరీక్షిద్దాం.', 'dat iz a PRAK-ti-kal sa-JES-chan; let as test it dis week.', 'Supporting a colleague’s idea.', '"Practical" means realistic and workable.'),
    s('office-48', 'Office Discussions', 'Intermediate', 'How can we streamline this process to save time?', 'సమయాన్ని ఆదా చేయడానికి మనం ఈ ప్రక్రియను ఎలా సులభతరం చేయవచ్చు?', 'hau kan wi STREEM-lain dis PRO-ses tu seiv taim?', 'Improving team efficiency.', '"Streamline" means make simpler and faster.'),
    s('office-49', 'Office Discussions', 'Advanced', 'From a user’s standpoint, simplicity is our biggest advantage.', 'వినియోగదారు కోణం నుండి చూస్తే, సరళతే మన అతిపెద్ద బలం.', 'fram a YOO-zarz STAND-point, sim-PLI-si-ti iz au-war BI-gest ad-VAN-tij.', 'User-focused discussion.', '"Standpoint" means point of view.'),
    s('office-50', 'Office Discussions', 'Advanced', 'Let us align on the final deadline so everyone stays on the same page.', 'అందరూ ఒకే అవగాహనతో ఉండేలా తుది గడువుపై ఏకాభిప్రాయానికి వద్దాం.', 'let as a-LAIN on da FAI-nal DED-lain so EV-ri-wan steiz on da seim peij.', 'Closing a team discussion.', '"On the same page" means having shared understanding.'),
  ],
  dialogues: [
    {
      title: 'Daily Stand-Up Update',
      situation: 'Morning team status call',
      roleA: 'Team Lead',
      roleB: 'Developer',
      lines: [
        { speaker: 'A', en: 'Good morning! Could you share your quick update for today?', te: 'శుభోదయం! ఈరోజు మీ పని అప్‌డేట్‌ను క్లుప్తంగా చెప్పగలరా?' },
        { speaker: 'B', en: 'Sure! Yesterday I completed the login page, and today I am working on the dashboard charts.', te: 'తప్పకుండా! నిన్న నేను లాగిన్ పేజీని పూర్తి చేశాను, ఈరోజు డ్యాష్‌బోర్డ్ చార్ట్స్‌పై పనిచేస్తున్నాను.' },
        { speaker: 'A', en: 'Great! Are you facing any blockers right now?', te: 'బాగుంది! ప్రస్తుతం మీకు ఏవైనా అడ్డంకులు ఉన్నాయా?' },
        { speaker: 'B', en: 'No blockers; everything is on track for Friday.', te: 'ఏ అడ్డంకులూ లేవు; శుక్రవారానికి అంతా సమయానికి పూర్తవుతుంది.' },
      ],
    },
    {
      title: 'Requesting Leave Professionally',
      situation: 'Asking manager for casual leave',
      roleA: 'Employee',
      roleB: 'Manager',
      lines: [
        { speaker: 'A', en: 'Good morning, sir. I would like to apply for two days of casual leave next week.', te: 'శుభోదయం సార్. వచ్చే వారం నేను రెండు రోజులు క్యాజువల్ లీవ్ కోసం దరఖాస్తు చేయాలనుకుంటున్నాను.' },
        { speaker: 'B', en: 'Sure, please make sure your urgent tasks are covered.', te: 'సరే, మీ అత్యవసర పనులను ఎవరికైనా అప్పగించేలా చూసుకోండి.' },
        { speaker: 'A', en: 'Yes, I have already handed them over to Ravi, and I will remain reachable on phone.', te: 'అవును సార్, నేను ఇప్పటికే వాటిని రవికి అప్పగించాను, నేను ఫోన్‌లో అందుబాటులో ఉంటాను.' },
      ],
    },
    {
      title: 'First Day at Office',
      situation: 'Onboarding with HR / Buddy',
      roleA: 'New Joiner',
      roleB: 'Teammate',
      lines: [
        { speaker: 'A', en: 'Good morning! Today is my first day in the team. Could you show me my workstation?', te: 'శుభోదయం! ఈ టీమ్‌లో ఈరోజు నా మొదటి రోజు. దయచేసి నా వర్క్‌స్టేషన్ చూపించగలరా?' },
        { speaker: 'B', en: 'Welcome aboard! Your desk is right next to the window.', te: 'స్వాగతం! మీ డెస్క్ కిటికీ పక్కనే ఉంది.' },
        { speaker: 'A', en: 'Thank you! I am excited to learn the workflow and contribute to the team.', te: 'ధన్యవాదాలు! వర్క్‌ఫ్లో నేర్చుకుని టీమ్‌కు నా సహకారం అందించడానికి ఉత్సాహంగా ఉన్నాను.' },
      ],
    },
    {
      title: 'Asking a Colleague for Help',
      situation: 'Debugging an issue together',
      roleA: 'Junior Dev',
      roleB: 'Senior Dev',
      lines: [
        { speaker: 'A', en: 'I am stuck on this error; do you have five minutes?', te: 'నేను ఈ ఎర్రర్ దగ్గర ఆగిపోయాను; మీకు ఐదు నిమిషాలు సమయం ఉందా?' },
        { speaker: 'B', en: 'Sure, let us sync up at your desk and look at the logs.', te: 'తప్పకుండా, మీ డెస్క్ దగ్గర కలిసి లాగ్స్ చూద్దాం.' },
        { speaker: 'A', en: 'Thanks a lot for helping me debug that issue!', te: 'ఆ సమస్యను పరిష్కరించడంలో సహాయం చేసినందుకు చాలా ధన్యవాదాలు!' },
      ],
    },
    {
      title: 'Professional Phone Follow-Up',
      situation: 'Calling a vendor or client',
      roleA: 'Ananya',
      roleB: 'Client',
      lines: [
        { speaker: 'A', en: 'Good morning, this is Ananya speaking from SpeakUp Tech.', te: 'శుభోదయం, నేను స్పీక్‌అప్ టెక్ నుండి అనన్య మాట్లాడుతున్నాను.' },
        { speaker: 'B', en: 'Hello Ananya! How can I help you today?', te: 'హలో అనన్య! ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?' },
        { speaker: 'A', en: 'I am calling to follow up on the email I sent yesterday regarding the invoice.', te: 'ఇన్‌వాయిస్ గురించి నిన్న నేను పంపిన ఇమెయిల్‌పై ఫాలో అప్ చేయడానికి కాల్ చేస్తున్నాను.' },
        { speaker: 'B', en: 'Yes, I received it. I will send a confirmation email right after this call.', te: 'అవును, నాకు అందింది. ఈ కాల్ తర్వాత వెంటనే నిర్ధారణ ఇమెయిల్ పంపుతాను.' },
      ],
    },
  ],
  vocabulary: [
    { word: 'Prioritize', te: 'ప్రాధాన్యత ఇవ్వడం', pronunciation: 'prai-O-ri-taiz', example: 'Prioritize urgent tasks first.' },
    { word: 'Blocker', te: 'పనిలో అడ్డంకి', pronunciation: 'BLO-kar', example: 'Report any blockers early.' },
    { word: 'Deliverable', te: 'పూర్తి చేయాల్సిన పని/అవుట్‌పుట్', pronunciation: 'di-LI-va-ra-bal', example: 'Check today’s deliverables.' },
    { word: 'Sync up', te: 'త్వరగా కలిసి చర్చించడం', pronunciation: 'singk ap', example: 'Let us sync up after lunch.' },
    { word: 'Hand over', te: 'బాధ్యత అప్పగించడం', pronunciation: 'hand O-var', example: 'Hand over tasks before leave.' },
    { word: 'On track', te: 'సమయానికి సక్రమంగా', pronunciation: 'on trak', example: 'The project is on track.' },
    { word: 'Streamline', te: 'సులభతరం చేయడం', pronunciation: 'STREEM-lain', example: 'Streamline the approval process.' },
    { word: 'Wrap up', te: 'ముగించడం', pronunciation: 'rap ap', example: 'Let us wrap up the meeting.' },
    { word: 'On the same page', te: 'ఒకే అవగాహనతో ఉండటం', pronunciation: 'on da seim peij', example: 'Make sure everyone is on the same page.' },
    { word: 'Constructive', te: 'నిర్మాణాత్మకమైన', pronunciation: 'kan-STRAK-tiv', example: 'Thank you for constructive feedback.' },
  ],
  quiz: [
    {
      question: 'When answering a professional phone call, what should you say?',
      options: ['I am Kiran.', 'Myself Kiran.', 'This is Kiran speaking.', 'Here Kiran.'],
      correctIndex: 2,
      explanation: 'In phone etiquette, always say "This is [Name] speaking."',
    },
    {
      question: 'Which phrase is correct when an employee wants a day off?',
      options: ['I want to give leave.', 'I need to take leave.', 'I am giving holiday.', 'I take holiday leave.'],
      correctIndex: 1,
      explanation: 'Employees "take leave" or "apply for leave"; managers "grant leave".',
    },
    {
      question: 'What does "on the same page" mean in a meeting?',
      options: ['Reading the same book', 'Having a shared understanding', 'Sitting together', 'Printing the same file'],
      correctIndex: 1,
      explanation: 'It means everyone agrees and understands the plan clearly.',
    },
    {
      question: 'Choose the correct preposition: "Sorry, I was ___ mute!"',
      options: ['in', 'at', 'on', 'by'],
      correctIndex: 2,
      explanation: 'We say "on mute" in video calls.',
    },
    {
      question: 'What does "wrap up" mean?',
      options: ['Pack a gift', 'Conclude or finish', 'Start again', 'Delay a task'],
      correctIndex: 1,
      explanation: '"Wrap up" means finish a meeting or task.',
    },
  ],
};
