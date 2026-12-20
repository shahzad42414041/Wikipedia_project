require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Article = require('../models/Article');

const WP = (name, label) => `[https://en.wikipedia.org/wiki/${name} ${label}]`;

const articles = [

{
title: 'Muhammad Ali Jinnah',
categories: ['Pakistan', 'Politicians', 'Founders'],
featured: true,
summary: `Muhammad Ali Jinnah (25 December 1876 – 11 September 1948) was a barrister, politician and founder of Pakistan. He led the All-India Muslim League and played a central role in the struggle for a separate homeland for Muslims of British India. He became the first Governor-General of Pakistan and is remembered as Quaid-e-Azam and Baba-e-Qaum.`,
infobox: [
{key:'Born',value:'25 December 1876, Karachi'},
{key:'Died',value:'11 September 1948, Karachi'},
{key:'Office',value:'First Governor-General of Pakistan'},
{key:'Party',value:'All-India Muslim League'},
{key:'Profession',value:'Barrister and Politician'},
{key:'Known as',value:'Quaid-e-Azam'}
],
body: `== Early life and education ==
Muhammad Ali Jinnah was born on 25 December 1876 in Karachi into a merchant family. His father was a successful businessman. Jinnah received his early education in Karachi and showed an interest in learning from a young age.

As a teenager, he travelled to London to study law. He joined Lincoln's Inn and qualified as a barrister. After completing his education, he returned to India and started his legal career in Bombay. Through hard work, intelligence and dedication, he became one of the most respected lawyers of his time.

== Entry into politics ==
Jinnah entered politics in the early twentieth century. Initially, he joined the Indian National Congress and supported cooperation between Hindus and Muslims. He believed that both communities could work together for political rights and independence from British rule.

In 1913, he joined the All-India Muslim League. He also played an important role in the Lucknow Pact of 1916, which brought the Congress and Muslim League together on several political issues.

== Leadership of the Muslim League ==
During the 1930s, Jinnah became the leading figure of the Muslim League. He reorganised the party and worked to unite Muslims from different regions of British India. He believed that Muslims needed political protection and the right to determine their own future.

His speeches, negotiations and political leadership helped transform the Muslim League into a major political organisation.

== Lahore Resolution ==
On 23 March 1940, the All-India Muslim League passed the Lahore Resolution. The resolution demanded independent political arrangements for Muslim-majority regions of British India.

This event became a major turning point in the Pakistan Movement. Jinnah played a central role in explaining and promoting the demand. The resolution is commemorated at Minar-e-Pakistan in Lahore.

== Creation of Pakistan ==
After years of political negotiations, Pakistan came into existence on 14 August 1947. Jinnah became the first Governor-General of the newly established country.

The creation of Pakistan brought enormous challenges. Millions of people migrated across the new borders, and the country needed administrative institutions, financial resources and a functioning government. Jinnah worked to establish the foundations of the new state.

== Vision and leadership ==
Jinnah believed in constitutional government, justice, equality and the protection of citizens' rights. In his speeches, he encouraged people to work honestly and contribute to the development of Pakistan.

He also emphasised national unity and the importance of discipline. His leadership during the independence movement made him one of the most influential political figures in South Asian history.

== Death and legacy ==
Jinnah died in Karachi on 11 September 1948 because of illness. His death was a great loss for the newly independent country. He was buried at Mazar-e-Quaid, which is now one of the most important national monuments of Pakistan.

Today, Jinnah is remembered as the founder of Pakistan. His portrait appears on Pakistani currency, and many educational institutions, roads and public places are named after him. His political ideas and leadership continue to be studied by students and historians.`,
references:[WP('Muhammad_Ali_Jinnah','Muhammad Ali Jinnah on Wikipedia')]
},

{
title:'Fatima Jinnah',
categories:['Pakistan','Politicians','Women'],
featured:true,
summary:`Fatima Jinnah (31 July 1893 – 9 July 1967) was a dentist, writer and political leader of Pakistan. She was the younger sister of Muhammad Ali Jinnah and is known as Madar-e-Millat (Mother of the Nation). She played an important role in the Pakistan Movement and encouraged women to participate in national and political activities.`,
infobox:[
{key:'Born',value:'31 July 1893, Karachi'},
{key:'Died',value:'9 July 1967, Karachi'},
{key:'Profession',value:'Dentist and Political Leader'},
{key:'Relatives',value:'Sister of Muhammad Ali Jinnah'},
{key:'Known as',value:'Madar-e-Millat'}
],
body:`== Early life and education ==
Fatima Jinnah was born on 31 July 1893 in Karachi. She belonged to a respected family and was the younger sister of Muhammad Ali Jinnah. From an early age, she showed interest in education and wanted to build an independent professional career.

She received her education in Karachi and later travelled to Calcutta to study dentistry. She graduated from a dental college and became one of the few professionally trained female dentists of her time. After completing her studies, she opened a dental clinic in Bombay.

== Relationship with Muhammad Ali Jinnah ==
Fatima Jinnah shared a close relationship with her brother Muhammad Ali Jinnah. After the death of his wife, she moved into his home and became an important source of support in his personal life.

She accompanied him during political meetings and public activities. Her support was especially important during the Pakistan Movement, when Jinnah was working to achieve a separate homeland for Muslims.

== Role in Pakistan Movement ==
Fatima Jinnah actively supported the Pakistan Movement. She travelled to different cities, participated in public gatherings and encouraged Muslim women to understand their political rights.

She believed that women should contribute to society and participate in national development. Her activities helped increase women's involvement in the political struggle for independence.

== Life after independence ==
After the creation of Pakistan in 1947, Fatima Jinnah continued to serve society. She supported different social and national activities and remained an important public figure.

After her brother's death in 1948, she continued to speak about his political vision and contributions. She also wrote a book titled My Brother, which provided personal memories and information about Muhammad Ali Jinnah's life.

== Presidential election of 1965 ==
In 1965, Fatima Jinnah contested the presidential election against Field Marshal Ayub Khan. She became the joint candidate of several opposition political parties.

Her campaign attracted large crowds throughout Pakistan. Many people supported her because they wanted democratic political change. Her election symbol was a lantern.

Although Ayub Khan won the election through the indirect electoral system, Fatima Jinnah remained an important symbol of political opposition and democratic struggle.

== Personality and achievements ==
Fatima Jinnah was known for her courage, determination and dedication to public service. She demonstrated that women could play important roles in politics, education and national leadership.

Her contribution to the Pakistan Movement and her efforts to promote women's participation made her an influential personality in the country's history.

== Death and legacy ==
Fatima Jinnah died on 9 July 1967 in Karachi. She was buried near her brother at Mazar-e-Quaid.

She is remembered as Madar-e-Millat, meaning Mother of the Nation. Several educational institutions, hospitals and public places have been named after her. Her life continues to inspire women and young people across Pakistan.`,
references:[WP('Fatima_Jinnah','Fatima Jinnah on Wikipedia')]
},

{
title:'Quaid-i-Azam University',
categories:['Pakistan','Universities','Islamabad'],
featured:true,
summary:`Quaid-i-Azam University (QAU) is a public research university located in Islamabad, Pakistan. Established in 1967, it is named after Muhammad Ali Jinnah. The university is known for its academic programmes, research facilities, diverse student community and contributions to higher education in Pakistan.`,
infobox:[
{key:'Type',value:'Public Research University'},
{key:'Location',value:'Islamabad, Pakistan'},
{key:'Established',value:'1967'},
{key:'Named after',value:'Muhammad Ali Jinnah'},
{key:'Campus',value:'Near the Margalla Hills'}
],
body:`== History ==
Quaid-i-Azam University was established in 1967 as the University of Islamabad. It was created to provide quality higher education and promote research in different academic fields.

In 1976, during the centenary celebrations of Muhammad Ali Jinnah's birth, the university was renamed Quaid-i-Azam University in his honour. Over the years, it developed into one of the most recognised public universities in Pakistan.

== Location and campus ==
The university is situated in Islamabad near the beautiful Margalla Hills. Its campus covers a large area and provides a peaceful environment for education and research.

The campus includes academic departments, laboratories, administrative offices, libraries, hostels and sports facilities. The natural surroundings and green spaces make it an attractive educational environment.

== Academic programmes ==
QAU offers undergraduate, graduate and postgraduate degree programmes in various disciplines. These include computer science, physics, chemistry, biology, economics, sociology, international relations and many other subjects.

The university focuses on both theoretical knowledge and practical learning. Students participate in classroom activities, research projects, laboratory experiments and academic discussions.

== Research and development ==
Research is one of the major priorities of Quaid-i-Azam University. Its faculty members and students work on research projects in science, technology, social sciences and humanities.

The university also has research centres and laboratories that support academic development. Its research activities contribute to scientific knowledge and help address different challenges faced by society.

== Student life ==
QAU has a diverse student community. Students come from different provinces, cities and regions of Pakistan, creating an environment where people can learn about different cultures and traditions.

The university provides opportunities to participate in student societies, sports competitions, cultural programmes and academic events. These activities help students improve communication, leadership and teamwork skills.

== Faculties and departments ==
The university has several faculties and departments covering a wide range of academic disciplines. These departments provide specialised education and encourage students to develop professional skills.

The Computer Science Department focuses on areas such as programming, software development, databases, artificial intelligence and computing technologies.

== Campus facilities ==
Students have access to libraries, computer laboratories, research facilities, hostels and other educational resources. These facilities support academic activities and provide opportunities for personal development.

The university also provides sports and recreational opportunities that help students maintain a balance between education and extracurricular activities.

== Reputation and achievements ==
Quaid-i-Azam University is widely recognised for its academic standards and research contributions. Many of its graduates have become scientists, researchers, teachers, government officers and professionals.

Its faculty members and alumni have contributed to education and research in Pakistan and internationally.

== Importance of QAU ==
QAU plays an important role in the development of higher education in Pakistan. It provides opportunities for students from different backgrounds to gain knowledge and develop their careers.

The university continues to contribute to national progress through education, research, innovation and academic excellence.`,
references:[WP('Quaid-i-Azam_University','Quaid-i-Azam University on Wikipedia')]
},

{
title:'Allama Iqbal',
categories:['Pakistan','Poets','Philosophers'],
featured:true,
summary:`Allama Muhammad Iqbal (9 November 1877 – 21 April 1938) was a famous poet, philosopher, barrister and political thinker of British India. He is known as Shair-e-Mashriq and Mufakkir-e-Pakistan. His poetry in Urdu and Persian inspired Muslims to develop confidence, unity and self-awareness.`,
infobox:[
{key:'Born',value:'9 November 1877, Sialkot'},
{key:'Died',value:'21 April 1938, Lahore'},
{key:'Occupation',value:'Poet, Philosopher, Barrister'},
{key:'Languages',value:'Urdu and Persian'},
{key:'Known as',value:'Shair-e-Mashriq'}
],
body:`== Early life and education ==
Allama Muhammad Iqbal was born on 9 November 1877 in Sialkot, Punjab. His father, Sheikh Noor Muhammad, encouraged him to develop good character and gain knowledge.

He received his early education in Sialkot. Later, he moved to Lahore and joined Government College, where he completed his master's degree in philosophy.

== Higher education in Europe ==
Iqbal travelled to Europe in 1905 for further education. He studied at the University of Cambridge and developed his understanding of philosophy and political thought.

He also attended the University of Munich in Germany, where he completed his doctorate in philosophy. He qualified as a barrister in London.

== Literary career ==
Allama Iqbal is considered one of the greatest poets of Urdu and Persian literature. His poetry focused on self-respect, courage, knowledge, unity and the importance of developing human potential.

His famous books include Bang-e-Dra, Bal-e-Jibril, Zarb-e-Kalim, Asrar-e-Khudi and Javid Nama.

== Philosophy of Khudi ==
One of Iqbal's most important philosophical concepts was Khudi, which means selfhood or self-awareness.

According to Iqbal, every individual should recognise their abilities and develop confidence through knowledge, hard work and strong character. He encouraged young people to become independent and productive members of society.

== Political contributions ==
Iqbal played an important role in the political development of Muslims in British India. He believed that Muslims had their own religious, cultural and social identity.

In 1930, during his presidential address at the Allahabad session of the All-India Muslim League, he presented the idea of a Muslim political unit in north-western India.

His ideas later became an important part of the intellectual background of the Pakistan Movement. He also encouraged Muhammad Ali Jinnah to lead the Muslim political struggle.

== Famous poetry ==
Some of Iqbal's most famous works include Bang-e-Dra, Bal-e-Jibril and Zarb-e-Kalim.

His famous poems include Lab Pe Aati Hai Dua, Tarana-e-Hind and Shikwa. His poetry discusses education, national identity, faith and the responsibilities of individuals.

== Death and legacy ==
Allama Iqbal died on 21 April 1938 in Lahore. Although he did not live to see the creation of Pakistan, his political ideas and poetry influenced the movement that eventually led to independence.

He was buried near the Badshahi Mosque in Lahore. Today, Iqbal is remembered as the national poet of Pakistan. His birthday, 9 November, is observed in his honour.

His message of knowledge, self-confidence, hard work and unity continues to inspire students and young people around the world.`,
references:[WP('Muhammad_Iqbal','Allama Iqbal on Wikipedia')]
},

{
title:'Shahid Afridi',
categories:['Pakistan','Cricketers','Sportspeople'],
featured:true,
summary:`Shahid Khan Afridi (born 1 March 1980) is a former Pakistani international cricketer famous for aggressive batting, powerful sixes and leg-spin bowling. Known as Boom Boom Afridi, he represented Pakistan in international cricket for many years and was part of the team that won the 2009 ICC World Twenty20.`,
infobox:[
{key:'Born',value:'1 March 1980, Khyber Agency, Pakistan'},
{key:'Role',value:'All-rounder'},
{key:'Batting',value:'Right-handed'},
{key:'Bowling',value:'Right-arm leg break'},
{key:'International debut',value:'1996'},
{key:'Nickname',value:'Boom Boom'}
],
body:`== Early life ==
Shahid Khan Afridi was born on 1 March 1980 in Khyber Agency, Pakistan. From an early age, he showed an interest in cricket and developed his skills by playing the sport regularly.

His natural talent, confidence and aggressive playing style helped him move towards professional cricket at a young age.

== International cricket career ==
Afridi made his international debut for Pakistan in 1996. He quickly attracted attention because of his attacking batting style.

In only his second One Day International match, he scored a century against Sri Lanka in Nairobi. He completed his hundred in just 37 balls, setting a new record for the fastest ODI century at that time.

== Playing style ==
Shahid Afridi was famous for his aggressive batting. He often attacked bowlers from the beginning of an innings and became particularly popular for hitting powerful sixes.

Apart from batting, Afridi was an effective leg-spin bowler. He could take important wickets and provide valuable support to the team's bowling attack.

== Major achievements ==
Afridi represented Pakistan in Test matches, One Day Internationals and Twenty20 International cricket.

During the 2007 ICC World Twenty20, Pakistan reached the final. In 2009, he played an important role in Pakistan's victory in the ICC World Twenty20.

He also represented Pakistan in major international tournaments, including the 2011 Cricket World Cup.

== Captaincy ==
Afridi served as captain of the Pakistan national cricket team in limited-overs formats. His leadership style was energetic and aggressive.

He led Pakistan in several international competitions and encouraged players to perform with confidence.

== Franchise cricket ==
Apart from international cricket, Afridi participated in different domestic and international T20 leagues.

He played in several franchise competitions and also represented teams in the Pakistan Super League, including Peshawar Zalmi.

== Retirement ==
After representing Pakistan for more than two decades, Afridi announced his retirement from international cricket in 2018.

His career included many memorable performances, records and achievements.

== Charity work ==
Afridi established the Shahid Afridi Foundation to support people in need. The organisation focuses on healthcare, education and community development.

Through charitable activities, the foundation aims to improve access to basic facilities and support disadvantaged communities.

== Legacy ==
Shahid Afridi is remembered as one of Pakistan's most entertaining and influential cricketers. His aggressive batting style made him extremely popular among cricket fans.

Even after retirement, he remains involved in cricket-related activities, charity work and public events.`,
references:[WP('Shahid_Afridi','Shahid Afridi on Wikipedia')]
},

{
title:'Mir Taqi Mir',
categories:['Poets','Urdu literature'],
featured:true,
summary:`Mir Taqi Mir (1723–1810) was one of the most important classical Urdu poets. Known as Khuda-e-Sukhan, he is remembered for his ghazals, emotional depth and simple language. His poetry explores love, sadness, loneliness and human experiences.`,
infobox:[
{key:'Born',value:'1723, Agra'},
{key:'Died',value:'1810,Lucknow'},
{key:'Occupation',value:'Urdu Poet'},
{key:'Known as',value:'Khuda-e-Sukhan'},
{key:'Language',value:'Urdu and Persian'}
],
body:`== Early life ==
Mir Taqi Mir was born in 1723 in Agra during the period of the Mughal Empire. His original name was Muhammad Taqi, and he later became famous through his pen name Mir.

After the death of his father, Mir faced several personal difficulties and eventually travelled to Delhi in search of education and better opportunities.

== Education ==
In Delhi, Mir studied literature and became connected with important literary personalities of his time. He received guidance from scholars and poets, including Khan-e-Arzu.

Delhi was an important centre of Urdu and Persian literature during the eighteenth century. Mir developed his poetic abilities in this environment.

== Historical background ==
Mir lived during a period of political instability and social change. The Mughal Empire was declining, and Delhi experienced several invasions and periods of destruction.

These difficult circumstances affected his personal life and influenced his poetry. His writings often expressed sadness, loss and uncertainty.

== Literary career ==
Mir Taqi Mir is considered one of the greatest poets in the history of Urdu literature. His poetry mainly focused on love, emotions, sadness, separation and the difficulties of human life.

He wrote ghazals using simple and natural language. His ability to express deep feelings through ordinary words made his poetry popular among readers.

== Major works ==
Mir's poetry was collected in six diwans, which contain a large number of ghazals.

He also wrote Nikat-ush-Shu'ara, a collection containing information about poets of his time. Another important work was his autobiography, Zikr-e-Mir.

== Style of poetry ==
Mir's poetic style is known for its simplicity, emotional honesty and natural expression.

His poetry discusses love, heartbreak, loneliness, memories and the temporary nature of life. Readers continue to appreciate his ability to describe human feelings.

== Life in Lucknow ==
Due to political instability and difficult conditions in Delhi, Mir moved to Lucknow during the later part of his life.

Lucknow was becoming an important centre of literature, art and culture. Mir continued writing poetry and became an important personality in the literary circles of the city.

== Influence ==
Mir had a major influence on the development of Urdu poetry. Many later poets admired his writing style and considered him one of the greatest masters of the ghazal.

Mirza Ghalib also recognised Mir's literary greatness.

== Death and legacy ==
Mir Taqi Mir died in Lucknow in 1810. He is remembered as Khuda-e-Sukhan, meaning God of Poetry.

His ghazals are still read, discussed and quoted by poetry lovers. His work remains an important part of South Asian literary heritage.`,
references:[WP('Mir_Taqi_Mir','Mir Taqi Mir on Wikipedia')]
},
{
    title:'Mirza Ghalib',
    categories:['Poets','Urdu literature'],
    featured:true,
    summary:`Mirza Asadullah Baig Khan (27 December 1797 – 15 February 1869), popularly known as Mirza Ghalib, was one of the greatest Urdu and Persian poets of the Mughal period. His poetry is famous for its deep philosophical meanings, emotional expression and creativity.`,
    infobox:[
    {key:'Born',value:'27 December 1797, Agra'},
    {key:'Died',value:'15 February 1869, Delhi'},
    {key:'Pen names',value:'Ghalib, Asad'},
    {key:'Languages',value:'Urdu and Persian'},
    {key:'Known for',value:'Ghazals and Letters'}
    ],
    body:`== Early life ==
    Mirza Asadullah Baig Khan was born on 27 December 1797 in Agra, India. He belonged to a family of Turkish descent. His father died when he was very young, and he was raised by relatives.

    From an early age, Ghalib showed an interest in poetry and literature. He started writing poetry during his childhood and initially used the pen name Asad. Later, he adopted the name Ghalib.

    == Education ==
    Ghalib received his early education through traditional methods. He studied Persian, Arabic and other subjects that helped develop his literary abilities.

    As a young man, he moved to Delhi, which was an important centre of poetry, literature and Mughal culture.

    == Life during the Mughal period ==
    Ghalib lived during the final years of the Mughal Empire. He witnessed major political and social changes, including the decline of Mughal authority.

    He had connections with the royal court of the last Mughal emperor, Bahadur Shah Zafar. He received honorary titles and was associated with literary activities at the royal court.

    However, his life was not always comfortable. He experienced financial difficulties and often struggled with pension-related issues.

    == Revolt of 1857 ==
    The Revolt of 1857 was a major turning point in Ghalib's life. Delhi experienced serious destruction and political changes during this period.

    The decline of the Mughal Empire affected the cultural and literary environment of the city. Ghalib described the difficulties and changes of this period in his writings and letters.

    == Poetry ==
    Mirza Ghalib is especially famous for his Urdu ghazals. His poetry discusses love, sorrow, separation, philosophy, human emotions and the complexity of life.

    His verses are known for their multiple meanings. A single couplet can express different ideas depending on how the reader interprets it.

    == Major works ==
    Ghalib wrote poetry in both Urdu and Persian. Although he personally valued his Persian poetry highly, his Urdu Diwan became extremely popular.

    His ghazals are among the most widely read works in classical Urdu literature.

    == Contribution to Urdu prose ==
    Ghalib made an important contribution to Urdu prose through his letters.

    Before his time, formal Urdu letters often used complicated and decorative language. Ghalib introduced a more natural and conversational style.

    His letters contained humour, personal experiences and observations about society.

    == Personality ==
    Ghalib was known for his intelligence, confidence, humour and independent thinking. Despite facing financial and personal difficulties, he continued his literary activities.

    == Death and legacy ==
    Mirza Ghalib died on 15 February 1869 in Delhi. Today, he is remembered as one of the greatest poets of Urdu and Persian literature.

    His verses are regularly quoted, sung and studied by poetry lovers and literary scholars.`,
    references:[WP('Mirza_Ghalib','Mirza Ghalib on Wikipedia')]
    },
{
    title:'Faisal Mosque',
    categories:['Pakistan','Islamabad','Mosques','Landmarks'],
    featured:true,
    summary:`Faisal Mosque is one of the largest and most famous mosques in Pakistan. Located in Islamabad at the foot of the Margalla Hills, it is known for its unique modern architectural design inspired by a Bedouin tent. It is named after King Faisal of Saudi Arabia and attracts visitors from Pakistan and around the world.`,
    infobox:[
    {key:'Location',value:'Islamabad, Pakistan'},
    {key:'Architect',value:'Vedat Dalokay'},
    {key:'Construction',value:'1976–1986'},
    {key:'Minarets',value:'4'},
    {key:'Capacity',value:'About 300,000 worshippers'}
    ],
    body:`== Introduction ==
    Faisal Mosque is one of the most recognisable landmarks of Islamabad and an important religious site in Pakistan. It is located at the northern end of the city, near the beautiful Margalla Hills.

    The mosque is famous for its unusual architectural design, large prayer hall and four tall minarets. Unlike traditional mosques, it does not have a central dome.

    == History and construction ==
    The idea of building a national mosque in Pakistan developed during the early years of the country's history.

    An international design competition was organised to select the architect. The winning design was submitted by Turkish architect Vedat Dalokay.

    Construction began in 1976 with financial support from Saudi Arabia. The mosque was named after King Faisal of Saudi Arabia, who supported the project.

    The construction was completed in 1986. Since then, Faisal Mosque has become one of the most important religious and architectural landmarks in Pakistan.

    == Architectural design ==
    The architecture of Faisal Mosque is very different from traditional mosques in South Asia. Its design was inspired by the shape of a Bedouin tent.

    The main prayer hall has a large triangular structure with sloping walls. Four tall minarets stand at the corners of the mosque.

    The mosque does not have a traditional dome, which makes its architecture unique.

    == Size and capacity ==
    Faisal Mosque is one of the largest mosques in the world. Its prayer hall can accommodate thousands of worshippers, while the surrounding courtyards and grounds provide additional space.

    The entire complex has the capacity to accommodate approximately 300,000 people.

    == Location and surroundings ==
    The mosque is situated at the foot of the Margalla Hills in Islamabad. Its location provides a beautiful natural background and makes it visible from different parts of the capital.

    The combination of white architecture, green hills and open spaces makes it one of the most photographed places in Islamabad.

    == Religious importance ==
    Faisal Mosque serves as an important centre for Islamic worship and religious gatherings.

    Thousands of people visit the mosque every day to offer prayers. It also hosts large gatherings during Eid and other important religious occasions.

    == Educational and cultural importance ==
    Apart from its religious role, Faisal Mosque is also an important cultural and architectural symbol.

    Students of architecture, history and Islamic studies often study its unique design and historical background.

    == Tourism ==
    Faisal Mosque is one of the most popular tourist attractions in Islamabad. Local and international visitors come to explore its architecture and peaceful surroundings.

    Tourists often visit the mosque along with other attractions in Islamabad, including Daman-e-Koh and the Margalla Hills.

    == Legacy ==
    Faisal Mosque has become an important symbol of Islamabad and Pakistan. Its modern architecture, religious importance and historical background make it unique among the country's landmarks.

    Today, it continues to attract worshippers, students, researchers and tourists.`,
    references:[WP('Faisal_Mosque','Faisal Mosque on Wikipedia')]
    },

    {
    title:'Minar-e-Pakistan',
    categories:['Pakistan','Lahore','Monuments','Landmarks'],
    featured:true,
    summary:`Minar-e-Pakistan, meaning Tower of Pakistan, is a famous national monument located in Iqbal Park, Lahore. It commemorates the Lahore Resolution of 23 March 1940, which became a major milestone in the Pakistan Movement. The monument represents the struggle, determination and political vision behind the creation of Pakistan.`,
    infobox:[
    {key:'Location',value:'Iqbal Park, Lahore'},
    {key:'Built',value:'1960–1968'},
    {key:'Height',value:'About 70 metres'},
    {key:'Architect',value:'Nasreddin Murat-Khan'},
    {key:'Commemorates',value:'Lahore Resolution (1940)'}
    ],
    body:`== Introduction ==
    Minar-e-Pakistan is one of the most important national monuments of Pakistan. It is located in Iqbal Park in Lahore and represents the historical struggle that led to the creation of Pakistan.

    The monument was constructed at the place where the All-India Muslim League passed the Lahore Resolution on 23 March 1940.

    == Historical background ==
    Before the creation of Pakistan, Muslims of British India faced several political and constitutional challenges. They wanted protection for their political, religious and cultural rights.

    On 23 March 1940, the All-India Muslim League organised an important session at Minto Park in Lahore.

    Under the leadership of Muhammad Ali Jinnah, the organisation passed the Lahore Resolution, which called for independent political arrangements in Muslim-majority regions.

    == Lahore Resolution ==
    The Lahore Resolution was passed on 23 March 1940 during the annual session of the All-India Muslim League.

    The resolution was presented by A. K. Fazlul Huq and became an important political document in the history of South Asia.

    It provided a foundation for the political struggle that eventually resulted in the creation of Pakistan in August 1947.

    Because of its historical significance, 23 March is celebrated every year in Pakistan as Pakistan Day.

    == Construction ==
    After the creation of Pakistan, the government decided to construct a monument at the historical site of the Lahore Resolution.

    The foundation stone of Minar-e-Pakistan was laid on 23 March 1960. The construction continued for several years, and the monument was completed in 1968.

    The project was designed by architect and engineer Nasreddin Murat-Khan.

    == Architectural design ==
    Minar-e-Pakistan is approximately 70 metres tall and has a distinctive architectural structure.

    Its base is designed like a flower with several petals. The lower part of the monument is made from stone and marble, while the upper structure includes reinforced materials.

    The design represents the journey of the Pakistan Movement, from its early struggles to the achievement of independence.

    == Inscriptions ==
    The monument contains several important inscriptions that highlight the history and ideology of Pakistan.

    These inscriptions include the text of the Lahore Resolution, selected Quranic verses, names of Allah and extracts from the speeches of Muhammad Ali Jinnah.

    The monument also includes poetry and messages associated with Allama Iqbal.

    == Location and surroundings ==
    Minar-e-Pakistan is located in Iqbal Park, one of the well-known public parks in Lahore.

    Several famous historical landmarks are situated near the monument, including Badshahi Mosque and Lahore Fort.

    The location makes Minar-e-Pakistan an important part of Lahore's historical and cultural landscape.

    == National importance ==
    Minar-e-Pakistan represents the struggle and sacrifices made by Muslims of British India during the Pakistan Movement.

    It reminds people of the political leadership, public support and determination that contributed to the creation of Pakistan.

    == Pakistan Day ==
    Every year on 23 March, Pakistan Day is celebrated across the country.

    Minar-e-Pakistan becomes an important centre for national remembrance and historical activities.

    People visit the monument to honour the Lahore Resolution and remember the efforts of the leaders who worked for an independent homeland.

    == Tourism ==
    Minar-e-Pakistan is one of the major tourist attractions in Lahore. Visitors from different parts of Pakistan and other countries come to see the monument.

    Its historical background and unique architectural structure make it an important destination for students, tourists and history lovers.

    == Legacy ==
    Minar-e-Pakistan remains one of the strongest symbols of Pakistan's national identity.

    It represents the vision of independence and the determination of the people who participated in the Pakistan Movement.

    The monument continues to remind future generations about the importance of unity, leadership, political awareness and national responsibility.`,
    references:[WP('Minar-e-Pakistan','Minar-e-Pakistan on Wikipedia')]
    }

    ];

    (async () => {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/wikiclone');

        let added = 0;
          let updated = 0;

            for (const a of articles) {
                const existing = await Article.findOne({ title: a.title });

                    if (existing) {
                          existing.set(a);
                                await existing.save();
                                      updated++;
                                            console.log('Updated:', a.title);
                                                } else {
                                                      await Article.create(a);
                                                            added++;
                                                                  console.log('Added:', a.title);
                                                                      }
                                                                        }

                                                                          console.log(`Done. ${added} added, ${updated} updated.`);
                                                                            await mongoose.disconnect();
                                                                              process.exit(0);

                                                                              })().catch((e) => {
                                                                                console.error('Error:', e.message);
                                                                                  process.exit(1);
                                                                                  });
